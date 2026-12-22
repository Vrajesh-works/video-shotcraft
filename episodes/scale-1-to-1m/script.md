# How Apps Scale From 1 User to 1 Million

Annotated script. `script.txt` holds the same words with every tag and note removed.

[STATEMENT] (Hook: Hook, big text, no presenter)
Your app works great for ten users. Tomorrow it goes viral, and crashes in sixty seconds. Here's how big tech stops that from happening.

[STATEMENT] (Setup: Setup, big text, no presenter)
I'm Vrajesh, and on Vrajesh Works, I break down complex engineering topics so they actually make sense. Every massive app, Instagram, Uber, Netflix, started on a single computer. System design is just the blueprint for growing that one machine to handle millions of users. In the next six minutes, you'll see the exact steps that make it happen.

[DIAGRAM] (The single server trap: Browser -> one server holding web app and database)
Picture day one of your new app. Everything lives on one server: your website code, your backend logic, and your database.

[DIAGRAM] (The single server trap: Browser -> DNS (accent) -> server, IP comes back)
When someone types your website name, their browser asks DNS, the internet's phonebook that turns a domain name into a numeric IP address, where your server lives. The browser sends a request, your server grabs the data, and sends back the page. Clean and simple.

[STAT] (The single server trap: CPU bar spikes to 100 percent)
Now fast forward a month. Thousands of users show up. Suddenly, your web app and your database are fighting over the same CPU and memory. Everything slows to a crawl.

[DIAGRAM] (The single server trap: One box splits into web server and database)
Your very first upgrade? Split them up. Put your web app on one machine and your database on another. Now each tier can grow independently. That buys you time. Until a sudden traffic spike hits, and your single web server still buckles.

[BULLETS] (Scaling out: Server grows taller and pricier, then OFFLINE badge)
When one server isn't enough, you've got two choices. First, vertical scaling, buying a bigger, more powerful machine with more CPU and RAM. It's easy, and for small apps, it's totally fine. The catch? There's a hard ceiling on how big one machine can get, and if it crashes, your entire app goes dark.

[STAT] (Scaling out: One server multiplies into three)
Second, horizontal scaling, adding more ordinary machines to share the load. But if you have three web servers, how does a user's phone know which one to talk to?

[DIAGRAM] (Scaling out: Users -> load balancer (accent) -> servers 1, 2, 3; server 2 fails, traffic reroutes)
That's where a load balancer comes in. Think of it as a traffic cop sitting in front of your servers. Every incoming request hits the load balancer first, and it routes traffic evenly to whichever server is healthy and free. If Server 2 crashes, the traffic cop stops sending requests there, and your users never even notice.

[STATEMENT] (Scaling out: Section turn, big text, no presenter)
Great, your web tier is bulletproof. So what breaks next? Your database.

[DIAGRAM] (Scaling out: Primary DB syncs to two replicas; reads split across replicas)
In most apps, like social feeds or shopping sites, people read data way more often than they write it. Instead of hammering one database with everything, you add read replicas: copies of your database that only handle reads, while the primary database handles all the writes.

[DIAGRAM] (Caches and CDNs: Web server -> cache (accent) -> DB, fast green bounce)
Even with read replicas, fetching the exact same popular data from a database disk thousands of times a second is slow and expensive. So you drop a cache in front of your database. A cache is fast, short-term memory, tools like Redis, that stores frequently requested data in RAM. When a user asks for a trending post, your server checks the cache first. If it's there, you answer in milliseconds without ever bothering the database.

[DIAGRAM] (Caches and CDNs: Tokyo user hits a nearby edge instead of crossing the Pacific)
Okay, your data is fast now. But what about heavy files, photos, videos, and stylesheets, for a user halfway across the world? Sending a video from a server in Virginia to a phone in Tokyo takes real travel time. That's why apps use a CDN, a Content Delivery Network. It's a global network of edge servers that stores copies of your static files physically close to your users, so images and videos load almost instantly.

[STATEMENT] (Going massive: Section turn, big text, no presenter)
At this point, your app can easily handle hundreds of thousands of users. To cross a million, you need three final shifts.

[DIAGRAM] (Going massive: Session cookie moves out of server 1 into a shared store)
First, make your web servers stateless. Don't store user login sessions on the web server itself, otherwise that user is stuck talking to that exact machine. Move session data into a shared store like your cache or database so any server can handle any user.

[DIAGRAM] (Going massive: Web server drops jobs on a queue; two workers pick them up)
Second, what happens when a user uploads a big video or triggers a thousand emails? If your web server tries to finish that work while the user waits, the request times out. Instead, you add a message queue, a waiting line that lets your server say got it right away, while separate background workers pull jobs off the line and process them at their own pace.

[DIAGRAM] (Going massive: One giant DB splits into shard 1 (A to M) and shard 2 (N to Z))
Finally, what if your primary database gets so huge that one machine can't even store the data or keep up with writes? You use sharding, splitting your database into smaller pieces across multiple machines. Think of dividing a giant phonebook into A through M on one server, and N through Z on another. Each shard only holds a slice of your users, so your writes scale right alongside your traffic.

[STATEMENT] (Payoff: Payoff, big text, no presenter)
That's how you go from a single crashing server to an architecture built for a million users, without magic. Here's the one rule to remember for this entire series.

[QUOTE] (Payoff: Rule of the series)
System design isn't about memorizing buzzwords; it's about spotting the next bottleneck and adding the simplest layer that removes it.

[STATEMENT] (Next episode: Outro, big text, no presenter)
In Episode 2, we're zooming right into that very first arrow, how IP addresses, DNS, and HTTP actually get a request to your server in milliseconds. Click the video on screen to watch it next, and I'll see you there.
