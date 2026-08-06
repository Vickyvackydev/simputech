import React, { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { Header } from "../components/header";
import { ARTICLES_DATA } from "./insights";

export const ArticleView: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  
  const article = ARTICLES_DATA.find((a) => a.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!article) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl font-bold text-text-primary mb-4">Article Not Found</h1>
        <p className="text-text-secondary mb-8">The insight you are looking for does not exist.</p>
        <button 
          onClick={() => navigate("/")}
          className="text-primary hover:text-blue-400 font-medium flex items-center space-x-2 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-grow pt-32 pb-24 relative z-10">
        <div className="max-w-3xl mx-auto px-6 md:px-12 text-left">
          
          {/* Back Navigation */}
          <Link 
            to="/"
            className="inline-flex items-center text-sm font-medium text-text-secondary hover:text-primary transition-colors mb-10 group cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Insights
          </Link>

          {/* Article Header */}
          <header className="mb-12">
            <div className="flex items-center space-x-4 mb-6">
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold border border-primary/20 text-xs">
                {article.category}
              </span>
              <div className="flex items-center space-x-4 text-xs text-text-secondary/80">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  {article.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {article.readTime}
                </span>
              </div>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-extrabold text-text-primary tracking-tight leading-tight mb-6">
              {article.title}
            </h1>
            
            <p className="text-xl text-text-secondary/90 leading-relaxed font-medium">
              {article.excerpt}
            </p>
          </header>

          {/* Article Divider */}
          <div className="h-px w-full bg-border-subtle my-10"></div>

          {/* Article Content */}
          <article className="prose prose-invert prose-lg max-w-none text-text-secondary leading-loose">
            {article.content ? (
              <div dangerouslySetInnerHTML={{ __html: article.content }} />
            ) : (
              <p>Content for this article is being updated. Please check back later.</p>
            )}
          </article>
          
        </div>
      </main>
    </div>
  );
};

export default ArticleView;
