const { MongoClient } = require("mongodb");

const URI = "mongodb://localhost:27017";
const client = new MongoClient(URI);

async function main() {
  await client.connect();
  const db = client.db("ieeevisTweets");
  const tweets = db.collection("tweet");

  // Drop target collections if they exist from a previous run
  await db.collection("Users").drop().catch(() => {});
  await db.collection("Tweets_Only").drop().catch(() => {});

  // --- Step 1: Create Users collection with unique users ---
  await tweets.aggregate([
    {
      $group: {
        _id: "$user.id",
        user: { $first: "$user" },
      },
    },
    {
      $replaceRoot: { newRoot: "$user" },
    },
    {
      $out: "Users",
    },
  ]).toArray();

  const userCount = await db.collection("Users").countDocuments();
  console.log(`Users collection created: ${userCount} unique users`);

  // --- Step 2: Create Tweets_Only collection referencing user by id ---
  await tweets.aggregate([
    {
      $addFields: {
        user_id: "$user.id",
      },
    },
    {
      $unset: "user",
    },
    {
      $out: "Tweets_Only",
    },
  ]).toArray();

  const tweetCount = await db.collection("Tweets_Only").countDocuments();
  console.log(`Tweets_Only collection created: ${tweetCount} tweets`);

  // Verify a sample document has user_id but no user object
  const sample = await db.collection("Tweets_Only").findOne({});
  console.log("\nSample Tweets_Only document (partial):");
  console.log({
    id: sample.id,
    text: sample.text?.slice(0, 60) + "...",
    user_id: sample.user_id,
    has_user_object: "user" in sample,
  });

  await client.close();
}

main().catch(console.error);
