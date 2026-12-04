const blogsRouter = require("express").Router();
const Blog = require("../models/blog");

//Retrieve all the blogs
blogsRouter.get("/", (request, response) => {
  Blog.find({}).then((blogs) => {
    response.json(blogs);
  });
});

// Retrieve a blog by id
blogsRouter.get("/:id", (request, response, next) => {
  Blog.findById(request.params.id)
    .then((blog) => {
      if (blog) {
        response.json(blog);
      } else {
        response.status(404).end();
      }
    })
    .catch((error) => next(error));
});

//Add a new blog
blogsRouter.post("/", (request, response) => {
  const blog = new Blog(request.body);

  blog.save().then((savedBlog) => {
    response.status(201).json(savedBlog);
  });
});

module.exports = blogsRouter;
