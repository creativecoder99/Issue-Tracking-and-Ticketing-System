import React, { useState, useEffect } from 'react';
import api from '../../api/auth.api'; // Use base api instance
import Button from '../common/Button';

const CommentSection = ({ ticketId }) => {
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchComments();
    }, [ticketId]);

    const fetchComments = async () => {
        try {
            const response = await api.get(`/tickets/${ticketId}/comments`);
            if (response.data.success) {
                setComments(response.data.data);
            }
        } catch (err) {
            console.error('Failed to fetch comments', err);
        }
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        setLoading(true);
        try {
            const response = await api.post(`/tickets/${ticketId}/comments`, { content: newComment });
            if (response.data.success) {
                setComments([...comments, response.data.data]);
                setNewComment('');
            }
        } catch (err) {
            console.error('Failed to add comment', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='mt-6'>
            <h3 className='text-lg font-bold mb-4'>Comments ({comments.length})</h3>

            <div className='mb-4 space-y-4'>
                {comments.map((comment) => (
                    <div key={comment._id} className='bg-white p-3 rounded-lg border border-gray-200' style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1rem' }}>
                        <div className='flex justify-between items-center mb-1'>
                            <span className='font-bold text-sm'>{comment.author?.username || 'Unknown'}</span>
                            <span className='text-xs text-secondary' style={{ color: 'var(--text-secondary)' }}>
                                {new Date(comment.createdAt).toLocaleString()}
                            </span>
                        </div>
                        <p className='text-sm'>{comment.content}</p>
                    </div>
                ))}
                {comments.length === 0 && <p className='text-secondary italic'>No comments yet.</p>}
            </div>

            <form onSubmit={onSubmit} className='mt-4'>
                <textarea
                    className="form-textarea mb-2"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Add a comment..."
                    rows="3"
                    required
                ></textarea>
                <Button type="submit" disabled={loading}>
                    {loading ? 'Posting...' : 'Post Comment'}
                </Button>
            </form>
        </div>
    );
};

export default CommentSection;
