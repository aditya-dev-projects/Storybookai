import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  RefreshCw,
  Search,
  PackageCheck,
  Truck,
  Eye,
  X,
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { useLanguage } from '../context/LanguageContext';

interface OrderRow {
  id: string;
  created_at: string;
  child_name: string;
  template_id: string;
  email: string;
  status: string;
  payment_status: string;
  pdf_url?: string;
  story_pages?: any[];
  shipping_address?: any;
}

export const AdminPage: React.FC = () => {
  const { t } = useLanguage();
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedOrder, setSelectedOrder] = useState<OrderRow | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase
          .from('book_orders')
          .select('*')
          .order('created_at', { ascending: false });

        if (!error && data) {
          const mapped: OrderRow[] = data.map((item: any) => ({
            id: item.id,
            created_at: item.created_at || new Date().toISOString(),
            child_name: item.child_name || item.child_details?.name || 'Hero',
            template_id: item.template_id || 'space-explorer',
            email: item.email || item.child_details?.email || 'N/A',
            status: item.status || 'preview',
            payment_status: item.payment_status || 'pending',
            pdf_url: item.pdf_url,
            story_pages: item.story_pages,
            shipping_address: item.shipping_address
          }));
          setOrders(mapped);
        }
      } catch (err) {
        console.error('Failed to fetch admin orders:', err);
      }
    } else {
      setOrders([
        {
          id: 'ord_demo_101',
          created_at: new Date().toISOString(),
          child_name: 'Aarav',
          template_id: 'space-explorer',
          email: 'parent@example.com',
          status: 'paid',
          payment_status: 'paid',
          pdf_url: '#',
          shipping_address: { fullName: 'Aarav Sharma', city: 'Mumbai', state: 'Maharashtra', phone: '+91 98765 43210' }
        }
      ]);
    }
    setLoading(false);
  };

  const handleMarkShipped = async (orderId: string) => {
    setUpdatingId(orderId);
    if (isSupabaseConfigured()) {
      try {
        await supabase
          .from('book_orders')
          .update({ status: 'shipped' })
          .eq('id', orderId);
      } catch (err) {
        console.error('Failed to update status to shipped:', err);
      }
    }
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'shipped' } : o));
    if (selectedOrder?.id === orderId) {
      setSelectedOrder(prev => prev ? { ...prev, status: 'shipped' } : null);
    }
    setUpdatingId(null);
  };

  const filteredOrders = orders.filter(o =>
    o.child_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    o.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    o.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-warm-border pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-heading font-bold text-secondary uppercase tracking-widest mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>ebnbuild Operations Portal</span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl text-warm-text">
            {t('admin.title')}
          </h1>
        </div>

        <button
          onClick={fetchOrders}
          className="px-4 py-2 rounded-xl bg-white border-2 border-warm-border hover:border-primary text-warm-text font-heading font-semibold text-sm flex items-center gap-2 shadow-sm transition-all"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border-2 border-warm-border shadow-soft">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-warm-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('admin.searchPlaceholder')}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-warm-border focus:border-primary outline-none font-sans text-sm font-medium"
          />
        </div>
        <span className="text-xs font-heading font-bold text-warm-muted uppercase">
          {t('admin.totalOrders')}: {filteredOrders.length}
        </span>
      </div>

      {/* Orders Table */}
      {loading ? (
        <div className="py-20 text-center bg-white rounded-3xl border-2 border-warm-border">
          <LoadingSpinner message="Loading Admin Orders Dashboard..." />
        </div>
      ) : (
        <div className="bg-white rounded-3xl border-2 border-warm-border overflow-hidden shadow-soft">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-warm-bg border-b-2 border-warm-border text-xs font-heading font-bold text-warm-muted uppercase">
                  <th className="py-4 px-6">{t('admin.colDate')}</th>
                  <th className="py-4 px-6">{t('admin.colChild')}</th>
                  <th className="py-4 px-6">{t('admin.colTemplate')}</th>
                  <th className="py-4 px-6">Recipient Email</th>
                  <th className="py-4 px-6">{t('admin.colStatus')}</th>
                  <th className="py-4 px-6">Payment</th>
                  <th className="py-4 px-6 text-right">{t('admin.colActions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-border text-sm font-sans">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-warm-muted font-medium">
                      No matching orders found.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-warm-bg/50 transition-colors">
                      <td className="py-4 px-6 font-mono text-xs text-warm-muted">
                        {new Date(ord.created_at).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-6 font-heading font-bold text-warm-text">
                        {ord.child_name}
                      </td>
                      <td className="py-4 px-6 text-xs font-semibold text-secondary uppercase">
                        {ord.template_id}
                      </td>
                      <td className="py-4 px-6 text-xs text-warm-muted font-medium">
                        {ord.email}
                      </td>
                      <td className="py-4 px-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-heading font-bold uppercase inline-block ${
                          ord.status === 'shipped'
                            ? 'bg-purple-100 text-purple-800'
                            : ord.status === 'paid'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}>
                          {ord.status}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-heading font-bold uppercase inline-block ${
                          ord.payment_status === 'paid'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-warm-bg text-warm-muted border border-warm-border'
                        }`}>
                          {ord.payment_status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right space-x-2">
                        <button
                          onClick={() => setSelectedOrder(ord)}
                          className="px-3 py-1.5 rounded-xl bg-warm-bg hover:bg-warm-border text-warm-text font-heading font-bold text-xs inline-flex items-center gap-1 transition-all"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>{t('admin.viewDetails')}</span>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Order Detail Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border-2 border-warm-border space-y-6 relative"
            >
              <div className="flex items-center justify-between border-b border-warm-border pb-4">
                <div className="flex items-center gap-2 font-heading font-extrabold text-xl text-warm-text">
                  <PackageCheck className="w-6 h-6 text-primary" />
                  <span>Order Details #{selectedOrder.id.substring(0, 8)}</span>
                </div>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="w-8 h-8 rounded-full bg-warm-bg hover:bg-warm-border flex items-center justify-center text-warm-muted hover:text-warm-text transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-xs font-sans text-warm-text">
                <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-warm-bg border border-warm-border">
                  <div>
                    <span className="font-heading font-bold text-warm-muted uppercase block">Child Hero:</span>
                    <span className="font-extrabold text-sm text-warm-text">{selectedOrder.child_name}</span>
                  </div>
                  <div>
                    <span className="font-heading font-bold text-warm-muted uppercase block">Email:</span>
                    <span className="font-semibold text-warm-text">{selectedOrder.email}</span>
                  </div>
                  <div>
                    <span className="font-heading font-bold text-warm-muted uppercase block">Template:</span>
                    <span className="font-semibold text-secondary uppercase">{selectedOrder.template_id}</span>
                  </div>
                  <div>
                    <span className="font-heading font-bold text-warm-muted uppercase block">Current Status:</span>
                    <span className="font-bold text-primary uppercase">{selectedOrder.status}</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="px-5 py-2.5 rounded-xl border border-warm-border text-warm-text font-heading font-semibold text-sm hover:bg-warm-bg"
                >
                  Close
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

