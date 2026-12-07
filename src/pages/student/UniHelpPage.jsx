import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MessageSquare, 
  Search, 
  ThumbsUp, 
  CheckCircle, 
  Plus, 
  ArrowRight, 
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

  const [newQuestion, setNewQuestion] = useState({
    title: '',
    content: '',
    category: 'General',
  });

  const categories = ['All', 'Documents', 'Academics', 'Hostel', 'Technical', 'General'];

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
    const updated = uniHelpPosts.find(p => p.id === postId);
    if (updated) setSelectedPost(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight">
            BMSCE UniHelp Q&A
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 mt-1">
            Community knowledge board for BMSCE student procedures, hostel regulations, and academic advice.
          </p>
        </div>

        <button
          onClick={() => setIsAskModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white font-medium text-xs transition-colors self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          Ask Question
        </button>
      </div>

      {/* Smart Service Banner */}
      {matchedOfficialService && (
        <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div>
            <p className="font-semibold text-zinc-900">
              Need official administrative action for "{matchedOfficialService.title}"?
            </p>
            <p className="text-zinc-500 text-[11px] mt-0.5">
              Submit directly to {matchedOfficialService.department} with a guaranteed {matchedOfficialService.slaHours}h SLA.
            </p>
          </div>
          <Link
            to="/student/services"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-zinc-900 text-white text-xs font-medium hover:bg-zinc-800 whitespace-nowrap self-start sm:self-auto"
          >
            Open Service
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      )}

      {/* Search & Categories */}
      <div className="bg-white p-3 rounded-xl border border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search SSP, PhaseShift, hostel out-pass..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-zinc-200 text-xs focus:ring-1 focus:ring-zinc-900"
          />
        </div>

        <div className="flex items-center gap-1 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                category === cat
                  ? 'bg-zinc-900 text-white'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Feed */}
      <div className="space-y-3">
        {filteredPosts.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-xl border border-zinc-200 p-4 hover:border-zinc-300 transition-colors"
          >
            <div className="flex items-start gap-3">
              <button
                onClick={() => upvoteUniHelpPost(post.id)}
                className="flex flex-col items-center justify-center min-w-[42px] px-2 py-1.5 rounded-lg bg-zinc-50 hover:bg-zinc-100 text-zinc-700 border border-zinc-200 transition-colors"
                title="Upvote"
              >
                <ThumbsUp className="w-3.5 h-3.5 text-zinc-600" />
                <span className="text-xs font-semibold mt-0.5">{post.upvotes}</span>
              </button>

              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1 text-[11px]">
                  <span className="px-1.5 py-0.2 rounded font-medium bg-zinc-100 text-zinc-600 border border-zinc-200">
                    {post.category}
                  </span>
                  {post.hasAcceptedAnswer && (
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded font-medium bg-emerald-50 text-emerald-800 border border-emerald-200">
                      <CheckCircle className="w-3 h-3 text-emerald-600" />
                      Resolved Solution
                    </span>
                  )}
                  <span className="text-zinc-400">
                    {post.author} • {post.createdAt}
                  </span>
                </div>

                <h3 
                  onClick={() => setSelectedPost(post)}
                  className="text-sm font-semibold text-zinc-900 hover:text-zinc-700 cursor-pointer"
                >
                  {post.title}
                </h3>
                <p className="text-xs text-zinc-600 mt-1 line-clamp-2 leading-relaxed">
                  {post.content}
                </p>

                {post.suggestedServiceTitle && (
                  <div className="mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-50 border border-zinc-200 text-xs text-zinc-700">
                    <span className="text-zinc-400">Official Link:</span>
                    <Link to="/student/services" className="font-semibold underline hover:text-zinc-900">
                      {post.suggestedServiceTitle}
                    </Link>
                  </div>
                )}

                <div className="mt-3 pt-2.5 border-t border-zinc-100 flex items-center justify-between text-xs text-zinc-500">
                  <button
                    onClick={() => setSelectedPost(post)}
                    className="font-medium text-zinc-700 hover:text-zinc-900 flex items-center gap-1"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>{post.answers.length} Answers</span>
                  </button>

                  <span className="text-[10px] text-zinc-400">
                    {post.answers.some(a => a.author.includes('Faculty') || a.author.includes('Dean') || a.author.includes('Warden')) 
                      ? '✓ Faculty Endorsed' 
                      : 'Student Discussion'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Ask Modal */}
      {isAskModalOpen && (
        <Modal
          isOpen={isAskModalOpen}
          onClose={() => setIsAskModalOpen(false)}
          title="Ask BMSCE Campus Community"
        >
          <form onSubmit={handleAskSubmit} className="space-y-3 text-xs">
            <div>
              <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                Question Title *
              </label>
              <input
                type="text"
                required
                value={newQuestion.title}
                onChange={(e) => setNewQuestion({ ...newQuestion, title: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-zinc-200 text-xs focus:ring-1 focus:ring-zinc-900"
                placeholder="e.g. When is the fastrack exam fee payment deadline for 2026?"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                Category
              </label>
              <select
                value={newQuestion.category}
                onChange={(e) => setNewQuestion({ ...newQuestion, category: e.target.value })}
                className="w-full px-3 py-1.5 rounded-lg border border-zinc-200 text-xs focus:ring-1 focus:ring-zinc-900"
              >
                <option value="General">General</option>
                <option value="Documents">Documents & Certificates (PJ Block)</option>
                <option value="Academics">Academics & Fastrack</option>
                <option value="Hostel">Hostel & Mess (Unit 1/2/3)</option>
                <option value="Technical">Technical & CCF Wi-Fi</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                Details & Context *
              </label>
              <textarea
                required
                rows={4}
                value={newQuestion.content}
                onChange={(e) => setNewQuestion({ ...newQuestion, content: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-zinc-200 text-xs focus:ring-1 focus:ring-zinc-900"
                placeholder="Describe your situation or department details..."
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-zinc-100">
              <button
                type="button"
                onClick={() => setIsAskModalOpen(false)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-600 hover:bg-zinc-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white font-medium text-xs"
              >
                Post Question
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Discussion Modal */}
      {selectedPost && (
        <Modal
          isOpen={Boolean(selectedPost)}
          onClose={() => setSelectedPost(null)}
          title="BMSCE Discussion Thread"
        >
          <div className="space-y-4 text-xs">
            <div className="pb-3 border-b border-zinc-100">
              <div className="flex items-center gap-2 mb-1 text-[11px] text-zinc-400">
                <span className="px-1.5 py-0.2 rounded bg-zinc-100 text-zinc-600 font-medium">
                  {selectedPost.category}
                </span>
                <span>{selectedPost.author} • {selectedPost.createdAt}</span>
              </div>
              <h3 className="text-base font-bold text-zinc-900">{selectedPost.title}</h3>
              <p className="text-xs text-zinc-700 mt-2 bg-zinc-50 p-3 rounded-lg border border-zinc-200 leading-relaxed">
                {selectedPost.content}
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-zinc-800 mb-2">
                {selectedPost.answers.length} Answers
              </h4>

              <div className="space-y-2">
                {selectedPost.answers.map((ans) => (
                  <div
                    key={ans.id}
                    className={`p-3 rounded-lg border ${
                      ans.isAccepted
                        ? 'bg-emerald-50/50 border-emerald-200'
                        : 'bg-white border-zinc-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1 text-[11px]">
                      <span className="font-semibold text-zinc-800">{ans.author}</span>
                      {ans.isAccepted ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-800">
                          <CheckCircle className="w-3 h-3 text-emerald-600" />
                          Accepted Solution
                        </span>
                      ) : (
                        <button
                          onClick={() => acceptUniHelpAnswer(selectedPost.id, ans.id)}
                          className="text-zinc-400 hover:text-emerald-700 font-medium"
                        >
                          Mark Solution
                        </button>
                      )}
                    </div>
                    <p className="text-xs text-zinc-700 leading-relaxed">{ans.content}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-zinc-100 flex gap-2">
              <input
                type="text"
                placeholder="Share your verified advice..."
                value={newAnswerText}
                onChange={(e) => setNewAnswerText(e.target.value)}
                className="flex-1 px-3 py-1.5 rounded-lg border border-zinc-200 text-xs focus:ring-1 focus:ring-zinc-900"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddAnswer(selectedPost.id);
                }}
              />
              <button
                type="button"
                onClick={() => handleAddAnswer(selectedPost.id)}
                className="px-3 py-1.5 rounded-lg bg-zinc-900 text-white font-medium text-xs hover:bg-zinc-800"
              >
                Reply
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
