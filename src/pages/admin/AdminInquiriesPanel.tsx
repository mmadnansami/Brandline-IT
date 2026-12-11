import React, { useState } from 'react';
import { Trash2, Save, CheckCircle2 } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import type { InquiryItem, InquiryStatus } from '../../types/cms';

const STATUS_OPTIONS: InquiryStatus[] = [
  'New',
  'In Review',
  'Contacted',
  'Proposal Sent',
  'Closed',
];

export const AdminInquiriesPanel: React.FC = () => {
  const { inquiries, updateInquiry, deleteCmsDocument } = useCms();
  const [filterStatus, setFilterStatus] = useState<'All' | InquiryStatus>('All');
  const [selected, setSelected] = useState<InquiryItem | null>(null);
  const [editStatus, setEditStatus] = useState<InquiryStatus>('New');
  const [editNotes, setEditNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');

  const filtered =
    filterStatus === 'All'
      ? inquiries
      : inquiries.filter((inq) => inq.status === filterStatus);

  const openInquiry = (item: InquiryItem) => {
    setSelected(item);
    setEditStatus(item.status);
    setEditNotes(item.internalNotes || '');
    setSavedNotice('');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    setSavedNotice('');
    try {
      await updateInquiry(selected.id, editStatus, editNotes);
      setSelected({ ...selected, status: editStatus, internalNotes: editNotes });
      setSavedNotice('Inquiry updated.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    await deleteCmsDocument('inquiries', id);
    if (selected?.id === id) setSelected(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#160535]">Inquiry Management</h2>
          <p className="text-xs text-[#433262]">
            Review Contact and Quote submissions, update pipeline status, and record internal notes.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#F3ECFF] border border-[#642D92]/15">
          {(['All', ...STATUS_OPTIONS] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilterStatus(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                filterStatus === status
                  ? 'brand-gradient text-white shadow-sm'
                  : 'text-[#3B126B] hover:text-[#160535] hover:bg-white/70'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="p-10 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/15 text-center text-sm text-[#433262]">
          No inquiries match the selected status filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 rounded-2xl bg-white border border-[#642D92]/15 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F7F3FF] border-b border-[#642D92]/15 text-[#3B126B]">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Client</th>
                    <th className="py-3 px-4 font-semibold">Service</th>
                    <th className="py-3 px-4 font-semibold">Type</th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                    <th className="py-3 px-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#642D92]/10">
                  {filtered.map((item) => (
                    <tr
                      key={item.id}
                      className={`hover:bg-[#F7F3FF] transition-colors ${
                        selected?.id === item.id ? 'bg-[#F3ECFF]' : ''
                      }`}
                    >
                      <td className="py-3 px-4">
                        <button
                          type="button"
                          onClick={() => openInquiry(item)}
                          className="text-left font-semibold text-[#160535] hover:text-[#642D92] cursor-pointer"
                        >
                          {item.fullName}
                        </button>
                        <div className="text-[#635285]">{item.email}</div>
                      </td>
                      <td className="py-3 px-4 text-[#433262]">{item.interestedService}</td>
                      <td className="py-3 px-4 text-[#433262] capitalize">{item.inquiryType}</td>
                      <td className="py-3 px-4 text-[#160535] font-semibold">{item.status}</td>
                      <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openInquiry(item)}
                          className="text-[#642D92] hover:text-[#3B126B] font-semibold cursor-pointer"
                        >
                          Inspect
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete inquiry from ${item.fullName}`}
                          onClick={() => handleDelete(item.id)}
                          className="text-red-700 hover:text-red-800 cursor-pointer inline-flex items-center"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/15 p-6">
            {!selected ? (
              <p className="text-sm text-[#433262]">
                Select an inquiry from the list to view full client requirements and update status.
              </p>
            ) : (
              <form onSubmit={handleSave} className="space-y-4">
                <div className="border-b border-[#642D92]/15 pb-3 space-y-1">
                  <h3 className="text-lg font-bold text-[#160535]">{selected.fullName}</h3>
                  <p className="text-xs text-[#433262]">
                    {selected.email} · {selected.phone}
                    {selected.whatsapp ? ` · WhatsApp: ${selected.whatsapp}` : ''}
                  </p>
                  {selected.company && (
                    <p className="text-xs font-medium text-[#642D92]">Company: {selected.company}</p>
                  )}
                </div>

                <div className="space-y-2 text-xs text-[#433262]">
                  <p>
                    <strong className="text-[#160535]">Service:</strong> {selected.interestedService}
                  </p>
                  <p>
                    <strong className="text-[#160535]">Budget:</strong> {selected.budget || 'Not specified'}
                  </p>
                  {selected.timeline && (
                    <p>
                      <strong className="text-[#160535]">Timeline:</strong> {selected.timeline}
                    </p>
                  )}
                  {selected.projectGoals && (
                    <p>
                      <strong className="text-[#160535]">Goals:</strong> {selected.projectGoals}
                    </p>
                  )}
                  <div className="pt-1">
                    <strong className="block text-[#160535] mb-1">Project Details:</strong>
                    <p className="p-3 rounded-lg bg-white border border-[#642D92]/15 whitespace-pre-line text-[#160535]">
                      {selected.projectDetails}
                    </p>
                  </div>
                </div>

                <div>
                  <label htmlFor="inq-status" className="block text-xs font-semibold text-[#160535] mb-1">
                    Inquiry Status
                  </label>
                  <select
                    id="inq-status"
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as InquiryStatus)}
                    className="w-full px-3 py-2 rounded-lg bg-white border border-[#642D92]/25 text-xs text-[#160535] focus:outline-none focus:border-[#642D92]"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="inq-notes" className="block text-xs font-semibold text-[#160535] mb-1">
                    Internal Notes
                  </label>
                  <textarea
                    id="inq-notes"
                    rows={3}
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    placeholder="Add internal team follow-up notes..."
                    className="w-full px-3 py-2 rounded-lg bg-white border border-[#642D92]/25 text-xs text-[#160535] placeholder-[#6B5B8C]/70 focus:outline-none focus:border-[#642D92]"
                  />
                </div>

                {savedNotice && (
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#642D92]">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{savedNotice}</span>
                  </p>
                )}

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg brand-gradient text-xs font-semibold text-white shadow-sm hover:brightness-110 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{saving ? 'Saving...' : 'Save Inquiry Changes'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
