const { MongoClient } = require("mongodb");

const URI = "mongodb://localhost:27017";
const client = new MongoClient(URI);

async function main() {
  await client.connect();
  const db = client.db("ieeevisTweets");
  const tweets = db.collection("tweet");

  const count = await tweets.countDocuments({
    retweeted_status: { $exists: false },
    in_reply_to_status_id: null,
  });

  console.log("Tweets that are not retweets or replies:", count);
  await client.close();
}

main().catch(console.error);
