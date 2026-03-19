# IEEE VIS 2020 Tweets — MongoDB Assignment

## Requirements

- [Node.js](https://nodejs.org/)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community)
- [MongoDB Database Tools](https://www.mongodb.com/try/download/database-tools) (for `mongoimport`)

## Setup

### 1. Install MongoDB (macOS via Homebrew)

```bash
brew tap mongodb/brew
brew install mongodb/brew/mongodb-community mongodb/brew/mongodb-database-tools
brew services start mongodb/brew/mongodb-community
```

### 2. Download and unzip the dataset

Download the tweets dump:
```
https://johnguerra.co/viz/influentials/ieeevis2020/ieeevis2020Tweets.dump.bz2
```

Unzip using [Keka](https://www.keka.io/) or [7-Zip](https://www.7-zip.org/). After extraction you should have `ieeevis2020Tweets.dump`.

### 3. Import the data into MongoDB

```bash
mongoimport -h localhost:27017 -d ieeevisTweets -c tweet --file ieeevis2020Tweets.dump
```

Expected output: `3325 document(s) imported successfully`

### 4. Install Node dependencies

```bash
npm install
```

## Running the Queries

```bash
node Query1.js   # How many tweets are not retweets or replies?
node Query2.js   # Top 10 screen_names by number of followers
node Query3.js   # Person with the most tweets
node Query4.js   # Top 10 people by avg retweets (min 4 tweets)
node Query5.js   # Separate Users into own collection, create Tweets_Only
```

## Query Descriptions

| File | Points | Description |
|------|--------|-------------|
| Query1.js | 10 | Count tweets that are neither retweets nor replies |
| Query2.js | 10 | Top 10 screen_names ranked by follower count |
| Query3.js | 10 | User who posted the most tweets in the dataset |
| Query4.js | 25 | Top 10 users by average retweet count (must have >3 tweets) |
| Query5.js | 30 | Splits embedded user data into a separate `Users` collection and creates `Tweets_Only` referencing users by `user_id` |

## AI Disclosure 
AI helped oprganize the read me into organized sections as well as the setup of the README and guiding me through downloading MongoDB
