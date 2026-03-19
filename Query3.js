const { MongoClient } = require("mongodb");

const URI = "mongodb://localhost:27017";
const client = new MongoClient(URI);

async function main() {
  await client.connect();
  const db = client.db("ieeevisTweets");
  const tweets = db.collection("tweet");

  const results = await tweets
    .aggregate([
      {
        $group: {
          _id: "$user.screen_name",
          tweet_count: { $sum: 1 },
        },
      },
      { $sort: { tweet_count: -1 } },
      { $limit: 1 },
      { $project: { _id: 0, screen_name: "$_id", tweet_count: 1 } },
    ])
    .toArray();

  const top = results[0];
  console.log(
    `Person with the most tweets: @${top.screen_name} (${top.tweet_count} tweets)`
  );

  await client.close();
}

main().catch(console.error);
