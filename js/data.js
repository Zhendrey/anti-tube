const videos = [
    // likes and watches come from different sources
    {
    thumbnail: "https://i.ytimg.com/vi/WUvTyaaNkzM/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=WUvTyaaNkzM",
    title: "The essence of calculus",
    author: "3Blue1Brown",
    stats: {
        likes: 277000,
        dislikes: 968,
        watches: 11636466
    }
    },
    // both stats rounded
    {
    thumbnail: "https://i.ytimg.com/vi/S0_qX4VJhMQ/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=S0_qX4VJhMQ",
    title: "Derivative formulas through geometry | Chapter 3, Essence of calculus",
    author: "3Blue1Brown",
    stats: {
        likes: 79000,
        dislikes: 156,
        watches: 3500000
    }
    },
    // likes rounded
    {
    thumbnail: "https://i.ytimg.com/vi/rfG8ce4nNh0/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=rfG8ce4nNh0",
    title: "Integration and the fundamental theorem of calculus | Chapter 8, Essence of calculus",
    author: "3Blue1Brown",
    stats: {
        likes: 58000,
        dislikes: 122,
        watches: 2579380
    }
    },
    {
    thumbnail: "https://i.ytimg.com/vi/pQN-pnXPaVg/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=pQN-pnXPaVg",
    title: "HTML Full Course - Build a Website Tutorial",
    author: "freeCodeCamp.org",
    stats: {
        likes: 175889,
        dislikes: 800,
        watches: 7714774
    }
    },
    {
    thumbnail: "https://i.ytimg.com/vi/G3e-cpL7ofc/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=G3e-cpL7ofc",
    title: "HTML & CSS Full Course - Beginner to Pro",
    author: "SuperSimpleDev",
    stats: {
        likes: 353451,
        dislikes: 495,
        watches: 20400535
    }
    },
    // older snapshot; likes figure unlabeled in source
    {
    thumbnail: "https://i.ytimg.com/vi/nu_pCVPKzTk/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=nu_pCVPKzTk",
    title: "Full Stack Web Development for Beginners (Full Course on HTML, CSS, JavaScript, Node.js, MongoDB)",
    author: "freeCodeCamp.org",
    stats: {
        likes: 30542,
        dislikes: 95,
        watches: 1042572
    }
    },
    {
    thumbnail: "https://i.ytimg.com/vi/UBVV8pch1dM/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=UBVV8pch1dM",
    title: "The Science of Thinking",
    author: "Veritasium",
    stats: {
        likes: 403185,
        dislikes: 1001,
        watches: 9328069
    }
    },
    {
    thumbnail: "https://i.ytimg.com/vi/cebFWOlx848/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=cebFWOlx848",
    title: "The Illusion of Truth",
    author: "Veritasium",
    stats: {
        likes: 150835,
        dislikes: 981,
        watches: 4199709
    }
    },
    {
    thumbnail: "https://i.ytimg.com/vi/mScpHTIi-kM/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=mScpHTIi-kM",
    title: "Once you understand game theory, you understand the world.",
    author: "Veritasium",
    stats: {
        likes: 851772,
        dislikes: 789,
        watches: 28164205
    }
    },
    {
    thumbnail: "https://i.ytimg.com/vi/DxL2HoqLbyA/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=DxL2HoqLbyA",
    title: "The Most Misunderstood Concept in Physics",
    author: "Veritasium",
    stats: {
        likes: 732121,
        dislikes: 421,
        watches: 31706033
    }
    }
].map((video, index) => (
    {id: index+1, ...video, title: video.title}
));

export default videos;