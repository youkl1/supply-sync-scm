import React, { useState } from 'react';
import { Alert, Card, Tag, Space, Badge, Modal, Descriptions, Progress, Statistic } from 'antd';

// 模拟数据
const alerts = [
  { id: 1, message: '供应商A延迟发货2天', level: 'error' },
  { id: 2, message: '物料B库存低于安全线', level: 'warning' },
  { id: 3, message: '供应商C质量检测异常', level: 'error' },
  { id: 4, message: '物流D运输延迟', level: 'warning' },
  { id: 5, message: '物料E库存充足', level: 'success' },
  { id: 6, message: '供应商F产能不足', level: 'warning' },
  { id: 7, message: '物流G路线拥堵', level: 'error' },
  { id: 8, message: '物料H价格上涨', level: 'warning' },
];

const suppliers = [
  { id: 1, name: '供应商A', status: 'error', material: '电子元件', leadTime: 7, onTimeRate: 85, contact: '张经理', phone: '138****1234', address: '上海市浦东新区' },
  { id: 2, name: '供应商B', status: 'warning', material: '包装材料', leadTime: 5, onTimeRate: 90, contact: '李经理', phone: '139****5678', address: '广州市白云区' },
  { id: 3, name: '供应商C', status: 'success', material: '塑料件', leadTime: 3, onTimeRate: 98, contact: '王经理', phone: '137****9012', address: '深圳市宝安区' },
  { id: 4, name: '供应商D', status: 'success', material: '金属件', leadTime: 4, onTimeRate: 95, contact: '赵经理', phone: '136****3456', address: '杭州市西湖区' },
  { id: 5, name: '供应商E', status: 'warning', material: '橡胶件', leadTime: 6, onTimeRate: 88, contact: '钱经理', phone: '135****7890', address: '成都市武侯区' },
  { id: 6, name: '供应商F', status: 'warning', material: '玻璃件', leadTime: 8, onTimeRate: 86, contact: '孙经理', phone: '134****2345', address: '武汉市江汉区' },
  { id: 7, name: '供应商G', status: 'success', material: '纸质品', leadTime: 2, onTimeRate: 99, contact: '周经理', phone: '133****6789', address: '北京市朝阳区' },
];

const logistics = [
  { id: 1, orderId: 'PO-001', status: 'in-transit', origin: '上海', destination: '北京', eta: '2026-03-26', carrier: '顺丰物流', vehicle: 'SF123456', progress: 65 },
  { id: 2, orderId: 'PO-002', status: 'in-transit', origin: '广州', destination: '成都', eta: '2026-03-27', carrier: '中通快递', vehicle: 'ZT789012', progress: 45 },
  { id: 3, orderId: 'PO-003', status: 'delayed', origin: '深圳', destination: '杭州', eta: '2026-03-28', carrier: '韵达快递', vehicle: 'YD345678', progress: 30 },
  { id: 4, orderId: 'PO-004', status: 'in-transit', origin: '成都', destination: '西安', eta: '2026-03-29', carrier: '申通快递', vehicle: 'ST901234', progress: 75 },
  { id: 5, orderId: 'PO-005', status: 'in-transit', origin: '武汉', destination: '南京', eta: '2026-03-30', carrier: '圆通快递', vehicle: 'YT567890', progress: 50 },
];

const ganttData = [
  { id: 1, orderId: 'PO-001', product: '产品A', production: { start: 0, end: 3 }, inventory: { start: 3, end: 4 }, shipping: { start: 4, end: 7 }, priority: 'high' },
  { id: 2, orderId: 'PO-002', product: '产品B', production: { start: 1, end: 4 }, inventory: { start: 4, end: 5 }, shipping: { start: 5, end: 8 }, priority: 'medium' },
  { id: 3, orderId: 'PO-003', product: '产品C', production: { start: 2, end: 5 }, inventory: { start: 5, end: 6 }, shipping: { start: 6, end: 9 }, priority: 'high' },
  { id: 4, orderId: 'PO-004', product: '产品D', production: { start: 3, end: 6 }, inventory: { start: 6, end: 7 }, shipping: { start: 7, end: 10 }, priority: 'low' },
  { id: 5, orderId: 'PO-005', product: '产品E', production: { start: 4, end: 7 }, inventory: { start: 7, end: 8 }, shipping: { start: 8, end: 11 }, priority: 'medium' },
  { id: 6, orderId: 'PO-006', product: '产品F', production: { start: 5, end: 8 }, inventory: { start: 8, end: 9 }, shipping: { start: 9, end: 12 }, priority: 'high' },
];

const nodeDetails = {
  '供应商': {
    title: '供应商详情',
    content: (
      <div>
        <Descriptions column={1}>
          <Descriptions.Item label="总供应商数">25</Descriptions.Item>
          <Descriptions.Item label="正常供应商">18</Descriptions.Item>
          <Descriptions.Item label="预警供应商">5</Descriptions.Item>
          <Descriptions.Item label="异常供应商">2</Descriptions.Item>
          <Descriptions.Item label="平均准时率">92%</Descriptions.Item>
          <Descriptions.Item label="平均交期">5.2天</Descriptions.Item>
        </Descriptions>
        <div className="mt-4">
          <h4 className="font-medium mb-2">供应商分布</h4>
          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>华东地区</span>
                <span>45%</span>
              </div>
              <div className="tech-progress">
                <div className="tech-progress-bar" style={{ width: '45%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>华南地区</span>
                <span>30%</span>
              </div>
              <div className="tech-progress">
                <div className="tech-progress-bar" style={{ width: '30%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>华北地区</span>
                <span>15%</span>
              </div>
              <div className="tech-progress">
                <div className="tech-progress-bar" style={{ width: '15%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>其他地区</span>
                <span>10%</span>
              </div>
              <div className="tech-progress">
                <div className="tech-progress-bar" style={{ width: '10%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  '生产': {
    title: '生产详情',
    content: (
      <div>
        <Descriptions column={1}>
          <Descriptions.Item label="当前生产订单">12</Descriptions.Item>
          <Descriptions.Item label="完成率">75%</Descriptions.Item>
          <Descriptions.Item label="平均生产周期">3.5天</Descriptions.Item>
          <Descriptions.Item label="设备利用率">88%</Descriptions.Item>
          <Descriptions.Item label="质量合格率">99.2%</Descriptions.Item>
        </Descriptions>
        <div className="mt-4">
          <h4 className="font-medium mb-2">生产进度</h4>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>产品A</span>
                <span>85%</span>
              </div>
              <div className="tech-progress">
                <div className="tech-progress-bar" style={{ width: '85%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>产品B</span>
                <span>60%</span>
              </div>
              <div className="tech-progress">
                <div className="tech-progress-bar" style={{ width: '60%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>产品C</span>
                <span>95%</span>
              </div>
              <div className="tech-progress">
                <div className="tech-progress-bar" style={{ width: '95%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  '入库': {
    title: '入库详情',
    content: (
      <div>
        <Descriptions column={1}>
          <Descriptions.Item label="今日入库量">1200件</Descriptions.Item>
          <Descriptions.Item label="库存总量">15000件</Descriptions.Item>
          <Descriptions.Item label="库存周转率">8.5次/年</Descriptions.Item>
          <Descriptions.Item label="平均入库时间">4小时</Descriptions.Item>
          <Descriptions.Item label="库存准确率">99.5%</Descriptions.Item>
        </Descriptions>
        <div className="mt-4">
          <h4 className="font-medium mb-2">库存状态</h4>
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-green-50 p-3 rounded-lg text-center">
              <div className="text-green-600 font-bold text-lg">85%</div>
              <div className="text-xs text-gray-500">正常库存</div>
            </div>
            <div className="bg-orange-50 p-3 rounded-lg text-center">
              <div className="text-orange-600 font-bold text-lg">10%</div>
              <div className="text-xs text-gray-500">预警库存</div>
            </div>
            <div className="bg-red-50 p-3 rounded-lg text-center">
              <div className="text-red-600 font-bold text-lg">5%</div>
              <div className="text-xs text-gray-500">缺货</div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  '物流': {
    title: '物流详情',
    content: (
      <div>
        <Descriptions column={1}>
          <Descriptions.Item label="在途订单">15</Descriptions.Item>
          <Descriptions.Item label="准时送达率">92%</Descriptions.Item>
          <Descriptions.Item label="平均运输时间">2.5天</Descriptions.Item>
          <Descriptions.Item label="物流成本占比">12%</Descriptions.Item>
        </Descriptions>
        <div className="mt-4">
          <h4 className="font-medium mb-2">物流时效分析</h4>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>同城配送</span>
                <span>1天</span>
              </div>
              <div className="tech-progress">
                <div className="tech-progress-bar" style={{ width: '30%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>省内配送</span>
                <span>2-3天</span>
              </div>
              <div className="tech-progress">
                <div className="tech-progress-bar" style={{ width: '50%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>跨省配送</span>
                <span>3-5天</span>
              </div>
              <div className="tech-progress">
                <div className="tech-progress-bar" style={{ width: '80%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  '客户': {
    title: '客户详情',
    content: (
      <div>
        <Descriptions column={1}>
          <Descriptions.Item label="总客户数">120</Descriptions.Item>
          <Descriptions.Item label="活跃客户">95</Descriptions.Item>
          <Descriptions.Item label="客户满意度">96%</Descriptions.Item>
          <Descriptions.Item label="平均订单金额">¥50,000</Descriptions.Item>
          <Descriptions.Item label="重复购买率">75%</Descriptions.Item>
        </Descriptions>
        <div className="mt-4">
          <h4 className="font-medium mb-2">客户分布</h4>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-blue-50 p-3 rounded-lg">
              <div className="text-blue-600 font-bold text-lg">60%</div>
              <div className="text-xs text-gray-500">企业客户</div>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg">
              <div className="text-purple-600 font-bold text-lg">40%</div>
              <div className="text-xs text-gray-500">个人客户</div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
};

function App() {
  const [selectedNode, setSelectedNode] = useState(null);
  const [showImpactModal, setShowImpactModal] = useState(false);
  const [showSupplierModal, setShowSupplierModal] = useState(false);
  const [showLogisticsModal, setShowLogisticsModal] = useState(false);
  const [impactData, setImpactData] = useState(null);
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [selectedLogistics, setSelectedLogistics] = useState(null);

  // 处理甘特图拖拽
  const handleGanttDrag = (orderId, phase, newStart, newEnd) => {
    // 模拟影响评估
    setImpactData({
      orderId,
      phase,
      oldStart: phase.start,
      oldEnd: phase.end,
      newStart,
      newEnd,
      impact: `交货期延迟 ${newEnd - phase.end} 天`,
      affectedOrders: ['PO-002', 'PO-003'],
      riskLevel: newEnd - phase.end > 2 ? '高' : '中',
      mitigation: '建议增加生产班次或寻找备选供应商',
    });
    setShowImpactModal(true);
  };

  // 处理供应商点击
  const handleSupplierClick = (supplier) => {
    setSelectedSupplier(supplier);
    setShowSupplierModal(true);
  };

  // 处理物流点击
  const handleLogisticsClick = (item) => {
    setSelectedLogistics(item);
    setShowLogisticsModal(true);
  };

  // 状态标签颜色
  const getStatusColor = (status) => {
    switch (status) {
      case 'success': return '#00B42A';
      case 'warning': return '#FF7D00';
      case 'error': return '#F53F3F';
      default: return '#165DFF';
    }
  };

  // 状态标签文本
  const getStatusText = (status) => {
    switch (status) {
      case 'success': return '正常';
      case 'warning': return '预警';
      case 'error': return '异常';
      default: return '未知';
    }
  };

  // 优先级标签颜色
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#F53F3F';
      case 'medium': return '#FF7D00';
      case 'low': return '#00B42A';
      default: return '#86909C';
    }
  };

  // 优先级标签文本
  const getPriorityText = (priority) => {
    switch (priority) {
      case 'high': return '高';
      case 'medium': return '中';
      case 'low': return '低';
      default: return '未知';
    }
  };

  return (
    <div className="min-h-screen bg-grid">
      {/* 顶部全局预警栏 */}
      <div className="bg-red-50 border-b border-red-200 py-3 overflow-hidden">
        <div className="alert-bar whitespace-nowrap">
          <Space size="large">
            {alerts.map(alert => (
              <Alert
                key={alert.id}
                message={alert.message}
                type={alert.level}
                showIcon
                className="inline-flex items-center px-4 py-2 rounded-lg"
              />
            ))}
          </Space>
        </div>
      </div>

      {/* 主内容区 */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-700">供应链协同指挥中心</h1>
          <div className="flex space-x-4">
            <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-200 flex items-center">
              <span className="text-sm text-gray-500 mr-2">当前时间:</span>
              <span className="text-sm font-medium">{new Date().toLocaleString()}</span>
            </div>
            <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-200 flex items-center">
              <span className="text-sm text-gray-500 mr-2">系统状态:</span>
              <span className="text-sm font-medium text-green-600">正常运行</span>
            </div>
          </div>
        </div>

        {/* 核心指标卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="tech-card p-4">
            <Statistic 
              title="总供应商" 
              value={25} 
              prefix={<span className="text-primary">🏭</span>} 
            />
            <div className="mt-2 text-xs text-gray-500">
              <span className="text-green-600">↑ 2</span> 较上月
            </div>
          </div>
          <div className="tech-card p-4">
            <Statistic 
              title="在途订单" 
              value={15} 
              prefix={<span className="text-primary">🚛</span>} 
            />
            <div className="mt-2 text-xs text-gray-500">
              <span className="text-red-600">↑ 3</span> 较昨日
            </div>
          </div>
          <div className="tech-card p-4">
            <Statistic 
              title="库存水平" 
              value={85} 
              suffix="%" 
              prefix={<span className="text-primary">📦</span>} 
            />
            <div className="mt-2 text-xs text-gray-500">
              <span className="text-green-600">↑ 5%</span> 较上周
            </div>
          </div>
          <div className="tech-card p-4">
            <Statistic 
              title="准时率" 
              value={92} 
              suffix="%" 
              prefix={<span className="text-primary">⏱️</span>} 
            />
            <div className="mt-2 text-xs text-gray-500">
              <span className="text-green-600">↑ 2%</span> 较上月
            </div>
          </div>
        </div>

        {/* 核心视图：供应链地图 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          {/* 左侧：供应商列表 */}
          <div className="lg:col-span-3">
            <div className="tech-card h-full p-4">
              <h3 className="text-lg font-semibold mb-4">供应商状态</h3>
              <div className="space-y-4">
                {suppliers.map(supplier => (
                  <div 
                    key={supplier.id} 
                    className="bg-white p-4 rounded-lg shadow-sm border-l-4 cursor-pointer transition-all hover:shadow-md"
                    style={{ borderLeftColor: getStatusColor(supplier.status) }}
                    onClick={() => handleSupplierClick(supplier)}
                  >
                    <div className="flex justify-between items-center">
                      <h4 className="font-medium">{supplier.name}</h4>
                      <Tag 
                        color={getStatusColor(supplier.status)} 
                        className="tech-tag"
                      >
                        {getStatusText(supplier.status)}
                      </Tag>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{supplier.material}</p>
                    <div className="flex justify-between text-xs text-gray-500 mt-2">
                      <span>交期: {supplier.leadTime}天</span>
                      <span>准时率: {supplier.onTimeRate}%</span>
                    </div>
                    <div className="mt-2">
                      <div className="text-xs text-gray-500 mb-1">准时率</div>
                      <div className="tech-progress">
                        <div 
                          className="tech-progress-bar" 
                          style={{ width: `${supplier.onTimeRate}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 中间：流程图 */}
          <div className="lg:col-span-6">
            <div className="tech-card h-full p-4">
              <h3 className="text-lg font-semibold mb-4">供应链流程</h3>
              <div className="flex flex-col items-center py-4">
                <div className="w-full max-w-3xl mb-8">
                  {/* 简化的流程图 */}
                  <div className="flex justify-between items-center w-full">
                    {Object.keys(nodeDetails).map((node, index) => (
                      <div key={node} className="flex items-center flex-1">
                        <div 
                          className="flow-node p-6 rounded-lg cursor-pointer min-w-[100px] flex-shrink-0"
                          onClick={() => setSelectedNode(node)}
                        >
                          <div className="text-center">
                            <div className="font-medium text-gray-700">{node}</div>
                            {selectedNode === node && (
                              <div className="text-xs text-primary mt-1">点击查看详情</div>
                            )}
                          </div>
                        </div>
                        {index < Object.keys(nodeDetails).length - 1 && (
                          <div className="flex-1 h-1 bg-gradient-to-r from-primary to-primary-light mx-4 relative">
                            <div className="absolute top-1/2 left-0 w-full transform -translate-y-1/2">
                              <div className="flex justify-between w-full px-2">
                                {[...Array(3)].map((_, i) => (
                                  <div 
                                    key={i} 
                                    className="w-2 h-2 rounded-full bg-white shadow-md"
                                    style={{ animationDelay: `${i * 0.5}s` }}
                                  ></div>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* 流程状态数据 */}
                <div className="w-full">
                  <h4 className="font-medium mb-4 text-gray-700">流程状态概览</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-500">总流程数</span>
                        <span className="font-semibold">24</span>
                      </div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-500">正常流程</span>
                        <span className="font-semibold text-green-600">18</span>
                      </div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-500">预警流程</span>
                        <span className="font-semibold text-orange-600">4</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">异常流程</span>
                        <span className="font-semibold text-red-600">2</span>
                      </div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-500">平均流程时长</span>
                        <span className="font-semibold">12.5天</span>
                      </div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-500">流程完成率</span>
                        <span className="font-semibold text-green-600">92%</span>
                      </div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-500">流程准时率</span>
                        <span className="font-semibold text-green-600">88%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">流程优化率</span>
                        <span className="font-semibold text-blue-600">15%</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* 最近流程状态 */}
                  <div className="mt-4">
                    <h5 className="font-medium mb-2 text-gray-700">最近流程状态</h5>
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center p-2 hover:bg-gray-50 rounded">
                          <span className="text-sm">PO-001 产品A</span>
                          <Tag color="green">已完成</Tag>
                        </div>
                        <div className="flex justify-between items-center p-2 hover:bg-gray-50 rounded">
                          <span className="text-sm">PO-002 产品B</span>
                          <Tag color="blue">进行中</Tag>
                        </div>
                        <div className="flex justify-between items-center p-2 hover:bg-gray-50 rounded">
                          <span className="text-sm">PO-003 产品C</span>
                          <Tag color="orange">预警</Tag>
                        </div>
                        <div className="flex justify-between items-center p-2 hover:bg-gray-50 rounded">
                          <span className="text-sm">PO-004 产品D</span>
                          <Tag color="red">异常</Tag>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 右侧：在途物流信息 */}
          <div className="lg:col-span-3">
            <div className="tech-card h-full p-4">
              <h3 className="text-lg font-semibold mb-4">在途物流</h3>
              <div className="space-y-4">
                {logistics.map(item => (
                  <div 
                    key={item.id} 
                    className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 cursor-pointer transition-all hover:shadow-md"
                    onClick={() => handleLogisticsClick(item)}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{item.orderId}</span>
                      <Badge 
                        status={item.status === 'delayed' ? 'error' : 'processing'} 
                        text={item.status === 'delayed' ? '延迟' : '运输中'} 
                      />
                    </div>
                    <div className="mt-3">
                      <div className="flex items-center text-sm">
                        <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>
                        <span>{item.origin}</span>
                        <div className="flex-1 mx-2 h-0.5 bg-gray-300 relative">
                          <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
                            <div className="track-animation w-2 h-2 rounded-full bg-blue-500"></div>
                          </div>
                        </div>
                        <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                        <span>{item.destination}</span>
                      </div>
                      <div className="mt-2">
                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                          <span>运输进度</span>
                          <span>{item.progress}%</span>
                        </div>
                        <div className="tech-progress">
                          <div 
                            className="tech-progress-bar" 
                            style={{ width: `${item.progress}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="mt-2 text-xs text-gray-500">
                        <div>预计到达: {item.eta}</div>
                        <div>承运商: {item.carrier}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 底部：履约进度甘特图 */}
        <div className="tech-card p-4">
          <h3 className="text-lg font-semibold mb-4">履约进度甘特图</h3>
          <div className="overflow-x-auto">
            <div className="min-w-[1000px]">
              {/* 甘特图头部 */}
              <div className="flex border-b pb-3 mb-3">
                <div className="w-48 font-medium">订单/产品</div>
                {Array.from({ length: 12 }, (_, i) => (
                  <div key={i} className="w-32 text-center text-sm text-gray-500">
                    {i + 1}天
                  </div>
                ))}
              </div>

              {/* 甘特图内容 */}
              {ganttData.map(item => (
                <div key={item.id} className="flex mb-4 items-center">
                  <div className="w-48">
                    <div className="font-medium">{item.orderId}</div>
                    <div className="text-sm text-gray-500">{item.product}</div>
                    <Tag 
                      color={getPriorityColor(item.priority)} 
                      className="mt-1"
                    >
                      优先级: {getPriorityText(item.priority)}
                    </Tag>
                  </div>
                  <div className="flex-1 flex">
                    {/* 生产阶段 */}
                    <div 
                      className="gantt-bar bg-gradient-to-r from-blue-500 to-blue-600 text-white text-xs flex items-center justify-center rounded-md"
                      style={{ 
                        width: `${(item.production.end - item.production.start) * 32}px`, 
                        marginLeft: `${item.production.start * 32}px` 
                      }}
                      onMouseDown={() => handleGanttDrag(item.orderId, item.production, item.production.start, item.production.end + 1)}
                    >
                      生产
                    </div>
                    {/* 入库阶段 */}
                    <div 
                      className="gantt-bar bg-gradient-to-r from-green-500 to-green-600 text-white text-xs flex items-center justify-center rounded-md"
                      style={{ 
                        width: `${(item.inventory.end - item.inventory.start) * 32}px`, 
                        marginLeft: `${(item.inventory.start - item.production.end) * 32}px` 
                      }}
                    >
                      入库
                    </div>
                    {/* 发货阶段 */}
                    <div 
                      className="gantt-bar bg-gradient-to-r from-purple-500 to-purple-600 text-white text-xs flex items-center justify-center rounded-md"
                      style={{ 
                        width: `${(item.shipping.end - item.shipping.start) * 32}px`, 
                        marginLeft: `${(item.shipping.start - item.inventory.end) * 32}px` 
                      }}
                    >
                      发货
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 节点详情弹窗 */}
      {selectedNode && (
        <Modal
          title={nodeDetails[selectedNode].title}
          open={!!selectedNode}
          onCancel={() => setSelectedNode(null)}
          footer={[
            <button 
              key="close" 
              className="tech-button"
              onClick={() => setSelectedNode(null)}
            >
              关闭
            </button>
          ]}
          className="tech-modal"
          width={600}
        >
          {nodeDetails[selectedNode].content}
        </Modal>
      )}

      {/* 影响评估浮窗 */}
      {showImpactModal && impactData && (
        <Modal
          title="影响评估"
          open={showImpactModal}
          onCancel={() => setShowImpactModal(false)}
          footer={[
            <button 
              key="close" 
              className="tech-button"
              onClick={() => setShowImpactModal(false)}
            >
              确认
            </button>
          ]}
          className="tech-modal"
          width={500}
        >
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">订单</p>
                <p className="font-medium">{impactData.orderId}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">阶段</p>
                <p className="font-medium">{impactData.phase === 'production' ? '生产' : impactData.phase === 'inventory' ? '入库' : '发货'}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">原时间</p>
                <p className="font-medium">{impactData.oldStart} - {impactData.oldEnd}天</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">新时间</p>
                <p className="font-medium">{impactData.newStart} - {impactData.newEnd}天</p>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-500">影响</p>
              <p className="font-medium text-red-500">{impactData.impact}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">风险等级</p>
              <Tag color={impactData.riskLevel === '高' ? 'red' : 'orange'}>
                {impactData.riskLevel}
              </Tag>
            </div>
            <div>
              <p className="text-sm text-gray-500">受影响订单</p>
              <p className="font-medium">{impactData.affectedOrders.join(', ')}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">缓解措施</p>
              <p className="font-medium">{impactData.mitigation}</p>
            </div>
          </div>
        </Modal>
      )}

      {/* 供应商详情弹窗 */}
      {showSupplierModal && selectedSupplier && (
        <Modal
          title="供应商详情"
          open={showSupplierModal}
          onCancel={() => setShowSupplierModal(false)}
          footer={[
            <button 
              key="close" 
              className="tech-button"
              onClick={() => setShowSupplierModal(false)}
            >
              关闭
            </button>
          ]}
          className="tech-modal"
          width={500}
        >
          <Descriptions column={1}>
            <Descriptions.Item label="供应商名称">{selectedSupplier.name}</Descriptions.Item>
            <Descriptions.Item label="状态">
              <Tag color={getStatusColor(selectedSupplier.status)}>
                {getStatusText(selectedSupplier.status)}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="供应物料">{selectedSupplier.material}</Descriptions.Item>
            <Descriptions.Item label="交货周期">{selectedSupplier.leadTime}天</Descriptions.Item>
            <Descriptions.Item label="准时率">{selectedSupplier.onTimeRate}%</Descriptions.Item>
            <Descriptions.Item label="联系人">{selectedSupplier.contact}</Descriptions.Item>
            <Descriptions.Item label="联系电话">{selectedSupplier.phone}</Descriptions.Item>
            <Descriptions.Item label="地址">{selectedSupplier.address}</Descriptions.Item>
          </Descriptions>
          <div className="mt-4">
            <h4 className="font-medium mb-2">历史合作记录</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>合作次数</span>
                <span className="font-medium">128次</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>总交易额</span>
                <span className="font-medium">¥1,250,000</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>最近合作</span>
                <span className="font-medium">2026-03-20</span>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* 物流详情弹窗 */}
      {showLogisticsModal && selectedLogistics && (
        <Modal
          title="物流详情"
          open={showLogisticsModal}
          onCancel={() => setShowLogisticsModal(false)}
          footer={[
            <button 
              key="close" 
              className="tech-button"
              onClick={() => setShowLogisticsModal(false)}
            >
              关闭
            </button>
          ]}
          className="tech-modal"
          width={500}
        >
          <Descriptions column={1}>
            <Descriptions.Item label="订单编号">{selectedLogistics.orderId}</Descriptions.Item>
            <Descriptions.Item label="状态">
              <Badge 
                status={selectedLogistics.status === 'delayed' ? 'error' : 'processing'} 
                text={selectedLogistics.status === 'delayed' ? '延迟' : '运输中'} 
              />
            </Descriptions.Item>
            <Descriptions.Item label="起始地">{selectedLogistics.origin}</Descriptions.Item>
            <Descriptions.Item label="目的地">{selectedLogistics.destination}</Descriptions.Item>
            <Descriptions.Item label="预计到达">{selectedLogistics.eta}</Descriptions.Item>
            <Descriptions.Item label="承运商">{selectedLogistics.carrier}</Descriptions.Item>
            <Descriptions.Item label="运输工具">{selectedLogistics.vehicle}</Descriptions.Item>
            <Descriptions.Item label="运输进度">
              <div className="w-full">
                <div className="flex justify-between text-sm mb-1">
                  <span>{selectedLogistics.progress}%</span>
                </div>
                <div className="tech-progress">
                  <div 
                    className="tech-progress-bar" 
                    style={{ width: `${selectedLogistics.progress}%` }}
                  ></div>
                </div>
              </div>
            </Descriptions.Item>
          </Descriptions>
          <div className="mt-4">
            <h4 className="font-medium mb-2">物流轨迹</h4>
            <div className="bg-gray-50 p-3 rounded-lg">
              <div className="space-y-2 text-sm">
                <div className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5 mr-2"></div>
                  <div>
                    <div>【已完成】{selectedLogistics.origin} 出库</div>
                    <div className="text-xs text-gray-500">2026-03-23 08:00</div>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 mr-2"></div>
                  <div>
                    <div>【运输中】{selectedLogistics.origin} → {selectedLogistics.destination}</div>
                    <div className="text-xs text-gray-500">2026-03-23 10:00</div>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-gray-300 mt-1.5 mr-2"></div>
                  <div>
                    <div>【待完成】{selectedLogistics.destination} 入库</div>
                    <div className="text-xs text-gray-500">预计 {selectedLogistics.eta}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default App;