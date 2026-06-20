const blogs = require("../data/blogs");


// Create Blog
exports.createBlog = (req, res) => {

    const { title, content, author } = req.body;

    if (!title || !content || !author) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const newBlog = {
        id: Date.now(),
        title,
        content,
        author
    };

    blogs.push(newBlog);

    res.status(201).json({
        message: "Blog created successfully",
        blog: newBlog
    });
};


// Get All Blogs
exports.getAllBlogs = (req, res) => {
    res.status(200).json(blogs);
};


// Get Blog By ID
exports.getBlogById = (req, res) => {

    const id = Number(req.params.id);

    const blog = blogs.find(blog => blog.id === id);

    if (!blog) {
        return res.status(404).json({
            message: "Blog not found"
        });
    }

    res.status(200).json(blog);
};


// Update Blog
exports.updateBlog = (req, res) => {

    const id = Number(req.params.id);

    const blog = blogs.find(blog => blog.id === id);

    if (!blog) {
        return res.status(404).json({
            message: "Blog not found"
        });
    }

    const { title, content, author } = req.body;

    if (title) blog.title = title;
    if (content) blog.content = content;
    if (author) blog.author = author;

    res.status(200).json({
        message: "Blog updated successfully",
        blog
    });
};


// Delete Blog
exports.deleteBlog = (req, res) => {

    const id = Number(req.params.id);

    const index = blogs.findIndex(blog => blog.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Blog not found"
        });
    }

    blogs.splice(index, 1);

    res.status(200).json({
        message: "Blog deleted successfully"
    });
};