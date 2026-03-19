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
          avg_retweets: { $avg: "$retweet_count" },
        },
      },
      { $match: { tweet_count: { $gt: 3 } } },
      { $sort: { avg_retweets: -1 } },
      { $limit: 10 },
      {
        $project: {
          _id: 0,
          screen_name: "$_id",
          tweet_count: 1,
          avg_retweets: { $round: ["$avg_retweets", 2] },
        },
      },
    ])
    .toArray();

  console.log("Top 10 users by avg retweets (min 4 tweets):");
  results.forEach((r, i) =>
    console.log(
      `${i + 1}. @${r.screen_name} — avg ${r.avg_retweets} retweets (${r.tweet_count} tweets)`
    )
  );

  await client.close();
}

main().catch(console.error);
