import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MessageSquareHeart, 
  Search, 
  ThumbsUp, 
  CheckCircle, 
  Plus, 
  Sparkles, 
  ArrowRight, 
  HelpCircle,
  MessageCircle,
  Share2,
  Send
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';

export const UniHelpPage = () => {
  const { 
    uniHelpPosts, 
    createUniHelpPost, 
    upvoteUniHelpPost, 
    addUniHelpAnswer, 
    acceptUniHelpAnswer,
    servicesCatalog 
  } = useApp();

  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [isAskModalOpen, setIsAskModalOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [newAnswerText, setNewAnswerText] = useState('');

  // Ask question form
  const [newQuestion, setNewQuestion] = useState({
    title: '',
    content: '',
    category: 'General',
  });

  const categories = ['All', 'Documents', 'Academics', 'Hostel', 'Technical', 'General'];

  // Smart suggestion: if user searches for bonafide or wifi etc., recommend official service
  const matchedOfficialService = servicesCatalog.find(s => 
    search.trim().length > 2 && (
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.category.toLowerCase().includes(search.toLowerCase())
    )
  );

  const filteredPosts = uniHelpPosts.filter(post => {
    const matchesSearch = 
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.content.toLowerCase().includes(search.toLowerCase());

    if (category === 'All') return matchesSearch;
    return matchesSearch && post.category === category;
  });

  const handleAskSubmit = (e) => {
    e.preventDefault();
    if (!newQuestion.title.trim() || !newQuestion.content.trim()) return;

    // Check if question title suggests an official service
    const matchedService = servicesCatalog.find(s => 
      newQuestion.title.toLowerCase().includes(s.title.toLowerCase().split(' ')[0].toLowerCase())
    );

    createUniHelpPost({
      title: newQuestion.title,
      content: newQuestion.content,
      category: newQuestion.category,
      suggestedServiceId: matchedService ? matchedService.id : null,
      suggestedServiceTitle: matchedService ? `Apply for ${matchedService.title}` : null,
    });

    setNewQuestion({ title: '', content: '', category: 'General' });
    setIsAskModalOpen(false);
  };

  const handleAddAnswer = (postId) => {
    if (!newAnswerText.trim()) return;
    addUniHelpAnswer(postId, newAnswerText);
    setNewAnswerText('');
    // refresh selected post from current state
    const updated = uniHelpPosts.find(p => p.id === postId);
    if (updated) setSelectedPost(updated);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              UniHelp Community Q&A
            </h1>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-violet-100 text-violet-800">
              Peer & Staff Knowledge
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Crowdsource quick campus tips, hostel guidelines, and peer advice from senior students and staff.
          </p>
        </div>

        <button
          onClick={() => setIsAskModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm shadow-md transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Ask a Question
        </button>
      </div>

      {/* Smart Official Service Link Banner */}
      {matchedOfficialService && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-indigo-500/5 border border-indigo-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in fade-in">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-600 text-white shadow-xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-indigo-950">
                Looking for official administrative action for "{matchedOfficialService.title}"?
              </p>
              <p className="text-[11px] text-slate-600">
                UniHelp is for peer advice. For formal approvals with guaranteed SLA ({matchedOfficialService.slaHours}h), use the official portal.
              </p>
            </div>
          </div>
          <Link
            to="/student/services"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold shadow-xs hover:bg-indigo-700 whitespace-nowrap self-start sm:self-auto"
          >
            Open Official Service
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      {/* Search & Category Filter */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search questions, bonafide, out-pass..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                category === cat
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Question Posts List */}
      <div className="space-y-4">
        {filteredPosts.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 hover:border-indigo-200 transition-all"
          >
            <div className="flex items-start gap-4">
              {/* Upvote Pill */}
              <button
                onClick={() => upvoteUniHelpPost(post.id)}
                className="flex flex-col items-center justify-center min-w-[48px] px-2 py-2 rounded-xl bg-slate-50 hover:bg-indigo-50 hover:text-indigo-600 text-slate-600 border border-slate-100 transition-colors"
                title="Upvote this question"
              >
                <ThumbsUp className="w-4 h-4" />
                <span className="text-xs font-bold mt-1">{post.upvotes}</span>
              </button>

              {/* Main Content */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-slate-100 text-slate-600">
                    {post.category}
                  </span>
                  {post.hasAcceptedAnswer && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-100 text-emerald-800">
                      <CheckCircle className="w-3 h-3 text-emerald-600" />
                      Resolved Solution
                    </span>
                  )}
                  <span className="text-xs text-slate-400">
                    Posted by {post.author} • {post.createdAt}
                  </span>
                </div>

                <h3 
                  onClick={() => setSelectedPost(post)}
                  className="text-base font-bold text-slate-900 hover:text-indigo-600 cursor-pointer transition-colors"
                >
                  {post.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed line-clamp-2">
                  {post.content}
                </p>

                {/* Smart Suggestion Pill embedded in post */}
                {post.suggestedServiceTitle && (
                  <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-indigo-50 border border-indigo-100 text-xs text-indigo-700 font-medium">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Official Service:</span>
                    <Link to="/student/services" className="font-bold underline hover:text-indigo-900">
                      {post.suggestedServiceTitle}
                    </Link>
                  </div>
                )}

                {/* Footer action bar */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <button
                    onClick={() => setSelectedPost(post)}
                    className="flex items-center gap-1.5 font-semibold text-indigo-600 hover:text-indigo-800"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{post.answers.length} Answers</span>
                  </button>

                  <span className="text-[11px] text-slate-400">
                    {post.answers.some(a => a.author.includes('Staff')) ? '🛡️ Staff Answered' : '👥 Student Discussion'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Ask Question Modal */}
      {isAskModalOpen && (
        <Modal
          isOpen={isAskModalOpen}
          onClose={() => setIsAskModalOpen(false)}
          title="Ask UniHelp Campus Community"
        >
          <form onSubmit={handleAskSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Question Title *
              </label>
              <input
                type="text"
                required
                value={newQuestion.title}
                onChange={(e) => setNewQuestion({ ...newQuestion, title: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                placeholder="e.g. What is the deadline for submitting fee receipts to Counter 2?"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Category
              </label>
              <select
                value={newQuestion.category}
                onChange={(e) => setNewQuestion({ ...newQuestion, category: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
              >
                <option value="General">General</option>
                <option value="Documents">Documents & Certificates</option>
                <option value="Academics">Academics & OD</option>
                <option value="Hostel">Hostel & Out-Pass</option>
                <option value="Technical">Technical & Wi-Fi</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Elaborate your question *
              </label>
              <textarea
                required
                rows={4}
                value={newQuestion.content}
                onChange={(e) => setNewQuestion({ ...newQuestion, content: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                placeholder="Give context so peers or staff can provide accurate answers..."
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsAskModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm shadow-xs"
              >
                Post to UniHelp
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Post Discussion Detail Modal */}
      {selectedPost && (
        <Modal
          isOpen={Boolean(selectedPost)}
          onClose={() => setSelectedPost(null)}
          title="UniHelp Thread"
          maxWidth="max-w-3xl"
        >
          <div className="space-y-6">
            {/* Main Question */}
            <div className="pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-slate-100 text-slate-600">
                  {selectedPost.category}
                </span>
                <span className="text-xs text-slate-400">
                  Asked by {selectedPost.author} • {selectedPost.createdAt}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">{selectedPost.title}</h3>
              <p className="text-sm text-slate-700 mt-2 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                {selectedPost.content}
              </p>
            </div>

            {/* Answers Section */}
            <div>
              <h4 className="text-sm font-bold text-slate-800 mb-3">
                {selectedPost.answers.length} Answers
              </h4>

              <div className="space-y-3">
                {selectedPost.answers.map((ans) => (
                  <div
                    key={ans.id}
                    className={`p-4 rounded-xl border ${
                      ans.isAccepted
                        ? 'bg-emerald-50/50 border-emerald-200'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-800">{ans.author}</span>
                        <span className="text-[10px] text-slate-400">{ans.createdAt}</span>
                      </div>
                      {ans.isAccepted ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                          <CheckCircle className="w-3.5 h-3.5" />
                          Accepted Solution
                        </span>
                      ) : (
                        <button
                          onClick={() => acceptUniHelpAnswer(selectedPost.id, ans.id)}
                          className="text-[11px] text-slate-400 hover:text-emerald-600 font-semibold"
                        >
                          Mark as Solution
                        </button>
                      )}
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">{ans.content}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Answer Input */}
            <div className="pt-4 border-t border-slate-100 space-y-2">
              <label className="block text-xs font-bold text-slate-700 uppercase">
                Add your response
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Share your verified experience or instructions..."
                  value={newAnswerText}
                  onChange={(e) => setNewAnswerText(e.target.value)}
                  className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleAddAnswer(selectedPost.id);
                  }}
                />
                <button
                  type="button"
                  onClick={() => handleAddAnswer(selectedPost.id)}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  Reply
                </button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
