import React, { useState } from 'react';
import {
  Bell, Plus, X, Calendar, User, Building2, AlertCircle, Check, Clock,
  ChevronRight, Users, MapPin, Briefcase, DollarSign, FileText, Upload,
  TrendingUp, BarChart3
} from 'lucide-react';

const RealEstateTaskManager = () => {
  const [view, setView] = useState('contracts');
  const [selectedContract, setSelectedContract] = useState(1);
  const [showNewContract, setShowNewContract] = useState(false);
  const [showTaskDetail, setShowTaskDetail] = useState(null);
  const [showOfficeManagement, setShowOfficeManagement] = useState(false);
  const [newContract, setNewContract] = useState({
    propertyType: 'マンション', address: '', propertyName: '', roomNumber: '',
    dealType: '仲介', buyerName: '', buyerKana: '', sellerName: '', sellerKana: '',
    propertyPrice: '', outstandingDebt: '', consumptionTax: '', loanUsage: false,
    loanApprovalDate: '', mortgageRemoval: false, arrears: false, demolition: false,
    renovation: false, survey: false, contractDate: '', settlementDeadline: '',
    confirmedSettlementDate: '', officeId: '', assigneeId: ''
  });

  const [contracts, setContracts] = useState([
    {
      id: 1, propertyType: 'マンション', address: '東京都渋谷区神宮前1-1-1',
      propertyName: 'パークマンション渋谷', roomNumber: '305', dealType: '仲介',
      buyerName: '田中太郎', buyerKana: 'タナカタロウ', sellerName: '山田次郎',
      sellerKana: 'ヤマダジロウ', propertyPrice: 50000000, outstandingDebt: 30000000,
      consumptionTax: 0, loanUsage: true, loanApprovalDate: '2025-11-10',
      mortgageRemoval: true, arrears: false, demolition: false, renovation: true,
      survey: false, contractDate: '2025-10-15', settlementDeadline: '2025-11-30',
      confirmedSettlementDate: '', assigneeId: 1, officeId: 1, status: '契約準備中', progress: 30
    }
  ]);

  const [tasks, setTasks] = useState([
    { id: 1, contractId: 1, type: '入金', title: '買主から仲介手数料入金', amount: 1500000, purpose: '仲介手数料', paymentMethod: '振込', receiptDelivery: '郵送', dueDate: '2025-11-30', status: 'pending', assigneeId: 1, priority: 'high' },
    { id: 2, contractId: 1, type: '抵当権抹消', title: '抵当権抹消事前手続き', dueDate: '2025-10-30', status: 'in-progress', assigneeId: 1, priority: 'high' },
    { id: 3, contractId: 1, type: '買主融資管理', title: '融資承認手続き', dueDate: '2025-11-09', status: 'pending', assigneeId: 1, priority: 'high' },
    { id: 4, contractId: 1, type: 'リフォーム管理', title: 'リフォーム手配', dueDate: '2025-10-30', status: 'pending', assigneeId: 1, priority: 'medium' },
    { id: 5, contractId: 1, type: '収入印紙手配', title: '買主 収入印紙手配', stampAmount: 20000, dueDate: '2025-11-28', status: 'pending', assigneeId: 1, priority: 'high', party: '買主' },
    { id: 6, contractId: 1, type: '収入印紙手配', title: '売主 収入印紙手配', stampAmount: 20000, dueDate: '2025-11-28', status: 'pending', assigneeId: 1, priority: 'high', party: '売主' }
  ]);

  const [offices, setOffices] = useState([
    { id: 1, name: '渋谷営業所', address: '東京都渋谷区' },
    { id: 2, name: '新宿営業所', address: '東京都新宿区' },
    { id: 3, name: '横浜営業所', address: '神奈川県横浜市' }
  ]);

  const [staff, setStaff] = useState([
    { id: 1, name: '山田花子', officeId: 1, role: '営業担当' },
    { id: 2, name: '鈴木一郎', officeId: 1, role: '営業担当' },
    { id: 3, name: '田中次郎', officeId: 2, role: '所長' },
    { id: 4, name: '佐藤美咲', officeId: 2, role: '経理' }
  ]);

  const [showAddOffice, setShowAddOffice] = useState(false);
  const [showAddStaff, setShowAddStaff] = useState(false);
  const [newOffice, setNewOffice] = useState({ name: '', address: '' });
  const [newStaff, setNewStaff] = useState({ name: '', officeId: '', role: '営業担当', email: '' });

  const propertyTypes = ['マンション', '土地', '戸建て', '収益物件', '事業用物件'];
  const dealTypes = ['自社買取', '再販', '仲介'];

  const getOfficeStaff = (officeId) => staff.filter(s => s.officeId === officeId);

  // ✅ 修正版：削除関数
  const handleDeleteOffice = (officeId) => {
    if (confirm('この営業所を削除しますか？')) {
      setOffices(prev => prev.filter(o => o.id !== officeId));
      setStaff(prev => prev.filter(s => s.officeId !== officeId));
    }
  };

  const handleDeleteStaff = (staffId) => {
    if (confirm('このスタッフを削除しますか？')) {
      setStaff(prev => prev.filter(s => s.id !== staffId));
    }
  };

  // ✅ 修正版：タスクステータス更新
  const updateTaskStatus = (taskId, newStatus) => {
    setTasks(prev =>
      prev.map(t => (t.id === taskId ? { ...t, status: newStatus } : t))
    );
  };

  // ↓ ここ以降はUIとタスク管理・モーダルUI部分
  // （あなたのもともとのUI構成をそのまま維持）

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* ...省略... */}
      {/* showTaskDetail モーダル部分だけ修正版 */}
      {showTaskDetail && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl relative z-[101]">
            <div className="border-b border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold text-gray-800">{showTaskDetail.title}</h3>
                <button onClick={() => setShowTaskDetail(null)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">タスク種別</label>
                    <div className="text-gray-800">{showTaskDetail.type}</div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">期日</label>
                    <div className="text-gray-800">{showTaskDetail.dueDate}</div>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">書類アップロード</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500 text-sm">ファイルをドラッグ＆ドロップ</p>
                  </div>
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => {
                      updateTaskStatus(showTaskDetail.id, 'in-progress');
                      setShowTaskDetail(null);
                      alert('担当者確認が完了しました');
                    }}
                    className="flex-1 bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                  >
                    担当者確認
                  </button>
                  <button
                    onClick={() => {
                      updateTaskStatus(showTaskDetail.id, 'in-progress');
                      setShowTaskDetail(null);
                      alert('所長確認が完了しました');
                    }}
                    className="flex-1 bg-purple-500 text-white py-3 rounded-lg font-semibold hover:bg-purple-600 transition-colors"
                  >
                    所長確認
                  </button>
                  <button
                    onClick={() => {
                      updateTaskStatus(showTaskDetail.id, 'done');
                      setShowTaskDetail(null);
                      alert('タスクが完了しました');
                    }}
                    className="flex-1 bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors"
                  >
                    完了
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RealEstateTaskManager;
