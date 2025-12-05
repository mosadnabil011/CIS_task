import Article from "../model/articale.model.js";

const createArticles = async (req, res) => {
    try {
        const article = new Article(req.body);
        const savedArticle = await article.save();
        res.status(201).json(savedArticle);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}
const getallArticles = async (req, res) => {
    try {
        const articles = await Article.find();
        res.json(articles);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}
const getarticaleById = async (req, res) => {
    try {
        const article = await Article.findById(req.params.id);
        if (!article) return res.status(404).json({ message: "Article not found" });
        res.json(article);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

const updateArticles = async (req, res) => {
    try {
        const updatedArticle = await Article.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updatedArticle) return res.status(404).json({ message: "Article not found" });
        res.json(updatedArticle);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}
const deleteArticles = async (req, res) => {
    try {
        const deletedArticle = await Article.findByIdAndDelete(req.params.id);
        if (!deletedArticle) return res.status(404).json({ message: "Article not found" });
        res.json({ message: "Article deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}
export { createArticles, getallArticles, getarticaleById, updateArticles, deleteArticles };