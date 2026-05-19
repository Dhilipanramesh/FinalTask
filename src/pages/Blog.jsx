function Blog() {
  const blogs = [
    {
      title: "Top React Tips",
      description:
        "Learn the best React practices for modern web development.",
    },
    {
      title: "Why Learn Python?",
      description:
        "Python is one of the most popular programming languages.",
    },
    {
      title: "UI UX Design Trends",
      description:
        "Explore modern UI and UX design trends in 2026.",
    },
    {
      title: "Become Full Stack Developer",
      description:
        "Step-by-step guide to becoming a full stack developer.",
    },
  ];

  return (
    <div className="page">
      <h1 className="title">Latest Blogs</h1>

      <div className="blog-grid">
        {blogs.map((blog, index) => (
          <div className="blog-card" key={index}>
            <h2>{blog.title}</h2>

            <p>{blog.description}</p>

            <button>Read More</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Blog;