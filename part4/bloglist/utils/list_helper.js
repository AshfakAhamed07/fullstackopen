const dummy = (blogs) => {
  return 1;
};

const totalLikes = (blogs) => {
  const reducer = (total, item) => {
    return total + item.likes;
  };
  return blogs.reduce(reducer, 0);
};

const favoriteBlog = (blogs) => {
  if (blogs.length === 0) return null;

  const reducer = (max, current) => {
    return current.likes > max.likes ? current : max;
  };
  return blogs.reduce(reducer, blogs[0]);
};

const mostBlogs = (blogs) => {
  if (blogs.length === 0) return null;
  const authorCounts = {};

  blogs.forEach((blog) => {
    if (authorCounts[blog.author]) {
      authorCounts[blog.author]++;
    } else {
      authorCounts[blog.author] = 1;
    }
  });

  const entries = Object.entries(authorCounts);

  const mostBlogsEntry = entries.reduce((max, current) => {
    return current[1] > max[1] ? current : max;
  });

  return {
    author: mostBlogsEntry[0],
    blogs: mostBlogsEntry[1],
  };
};

const mostLikes = (blogs) => {
  if (blogs.length === 0) return null;

  const likesTracker = {};

  blogs.forEach((blog) => {
    if (likesTracker[blog.author]) {
      likesTracker[blog.author] += blog.likes;
    } else {
      likesTracker[blog.author] = blog.likes;
    }
  });

  const entries = Object.entries(likesTracker);

  const topAuthor = entries.reduce((max, current) => {
    return current[1] > max[1] ? current : max;
  });

  return {
    author: topAuthor[0],
    likes: topAuthor[1],
  };
};

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
  mostLikes,
};
