'use client';

import { motion } from 'framer-motion';
import {
  DollarSign,
  Users,
  Coins,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Zap,
  Send,
  Plus,
  TrendingUp,
} from 'lucide-react';
import StatCard from '@/components/ui/stat-card';
import MiniChart from '@/components/ui/mini-chart';
import {
  mockDashboardStats,
  mockTransactions,
  mockCreators,
  formatCurrency,
  formatNumber,
  timeAgo,
} from '@/lib/mock-data';

export default function DashboardPage() {
  // Use first creator as "current user" for demo
  const currentCreator = mockCreators[0];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[#F5F5F5]">
            DASHBOARD
          </h1>
          <p className="text-sm text-[#52525B] mt-1">
            Welcome back, {currentCreator.displayName}
          </p>
        </div>
        <div className="flex gap-3">
          {/* TODO: Connect to actual token launch flow */}
          <button className="flex items-center gap-2 border-2 border-[#27272A] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#6D28FF] transition-all">
            <Send className="h-3.5 w-3.5" />
            Withdraw
          </button>
          <button className="flex items-center gap-2 bg-[#6D28FF] border-2 border-[#6D28FF] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_#F5F5F5]">
            <Plus className="h-3.5 w-3.5" />
            New Post
          </button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Total Earnings"
          value={formatCurrency(mockDashboardStats.totalEarnings)}
          change={mockDashboardStats.earningsChange}
          icon={<DollarSign className="h-4 w-4" />}
        />
        <StatCard
          label="Supporters"
          value={formatNumber(mockDashboardStats.totalSupporters)}
          change={mockDashboardStats.supportersChange}
          icon={<Users className="h-4 w-4" />}
          accentColor="#4ADE80"
        />
        <StatCard
          label="Token Price"
          value={`$${mockDashboardStats.tokenPrice.toFixed(4)}`}
          change={mockDashboardStats.tokenPriceChange}
          icon={<Coins className="h-4 w-4" />}
        />
        <StatCard
          label="Transactions"
          value={formatNumber(mockDashboardStats.totalTransactions)}
          change={mockDashboardStats.transactionsChange}
          icon={<Activity className="h-4 w-4" />}
          accentColor="#F97316"
        />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Token Analytics — spans 2 cols */}
        <div className="lg:col-span-2 bg-[#111113] border-2 border-[#27272A]">
          <div className="flex items-center justify-between px-5 py-4 border-b-2 border-[#27272A]">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 border-2 border-[#6D28FF] flex items-center justify-center">
                <TrendingUp className="h-4 w-4 text-[#6D28FF]" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-[#F5F5F5]">
                  {currentCreator.token.symbol} Analytics
                </h3>
                <p className="text-xs text-[#52525B]">Last 30 days</p>
              </div>
            </div>
            <div className="flex gap-1">
              {['7D', '30D', '90D', 'ALL'].map((period) => (
                <button
                  key={period}
                  className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider border-2 ${
                    period === '30D'
                      ? 'border-[#6D28FF] text-[#6D28FF] bg-[#6D28FF]/5'
                      : 'border-transparent text-[#52525B] hover:text-[#A1A1AA]'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>
          <div className="p-5">
            <div className="flex items-end gap-6 mb-6">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#52525B]">
                  Current Price
                </span>
                <p className="text-3xl font-black text-[#F5F5F5] tabular-nums">
                  ${currentCreator.token.price.toFixed(4)}
                </p>
              </div>
              <span
                className={`flex items-center gap-1 text-xs font-bold tabular-nums mb-1 ${
                  currentCreator.token.priceChange24h >= 0
                    ? 'text-[#4ADE80]'
                    : 'text-[#F97316]'
                }`}
              >
                {currentCreator.token.priceChange24h >= 0 ? (
                  <ArrowUpRight className="h-3 w-3" />
                ) : (
                  <ArrowDownRight className="h-3 w-3" />
                )}
                {currentCreator.token.priceChange24h >= 0 ? '+' : ''}
                {currentCreator.token.priceChange24h.toFixed(1)}%
              </span>
            </div>
            {/* Chart */}
            <div className="w-full overflow-hidden">
              <MiniChart
                data={currentCreator.token.chartData}
                width={700}
                height={200}
                color="auto"
              />
            </div>
            {/* Token Stats Row */}
            <div className="grid grid-cols-4 gap-4 mt-6 pt-5 border-t-2 border-[#1E1E22]">
              {[
                { label: 'Market Cap', value: formatCurrency(currentCreator.token.marketCap) },
                { label: 'Volume 24h', value: formatCurrency(currentCreator.token.volume24h) },
                { label: 'Holders', value: formatNumber(currentCreator.token.holders) },
                { label: 'Circulating', value: formatNumber(currentCreator.token.circulatingSupply) },
              ].map((stat) => (
                <div key={stat.label}>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#52525B]">
                    {stat.label}
                  </span>
                  <p className="text-sm font-bold text-[#A1A1AA] tabular-nums mt-0.5">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions + Supporter Growth */}
        <div className="space-y-5">
          {/* Quick Actions */}
          <div className="bg-[#111113] border-2 border-[#27272A]">
            <div className="px-5 py-4 border-b-2 border-[#27272A]">
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#A1A1AA]">
                Quick Actions
              </h3>
            </div>
            <div className="p-4 grid grid-cols-2 gap-3">
              {/* TODO: Connect to actual actions */}
              {[
                { icon: Zap, label: 'Tip Creator', color: '#6D28FF' },
                { icon: Coins, label: 'Buy Token', color: '#4ADE80' },
                { icon: Send, label: 'Withdraw', color: '#F97316' },
                { icon: Plus, label: 'New Post', color: '#7C3AED' },
              ].map((action) => (
                <button
                  key={action.label}
                  className="flex flex-col items-center gap-2 p-4 border-2 border-[#27272A] bg-[#0B0B0C] text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#6D28FF] transition-all"
                >
                  <action.icon className="h-5 w-5" style={{ color: action.color }} />
                  <span className="text-[10px] font-bold uppercase tracking-wider">
                    {action.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Supporter Growth */}
          <div className="bg-[#111113] border-2 border-[#27272A]">
            <div className="px-5 py-4 border-b-2 border-[#27272A]">
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#A1A1AA]">
                Supporter Growth
              </h3>
            </div>
            <div className="p-5">
              <div className="flex items-end justify-between mb-4">
                <div>
                  <p className="text-2xl font-black text-[#F5F5F5] tabular-nums">
                    {formatNumber(currentCreator.stats.supporters)}
                  </p>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#52525B]">
                    Total supporters
                  </span>
                </div>
                <span className="text-xs font-bold text-[#4ADE80] tabular-nums">
                  +{currentCreator.stats.weeklyGrowth}% this week
                </span>
              </div>
              {/* Simple bar chart */}
              <div className="flex items-end gap-1.5 h-20">
                {[35, 42, 28, 55, 48, 62, 58, 70, 65, 78, 85, 92].map((val, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${val}%` }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                    className="flex-1 bg-[#6D28FF]/20 border-t-2 border-[#6D28FF]"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="mt-5 bg-[#111113] border-2 border-[#27272A]">
        <div className="flex items-center justify-between px-5 py-4 border-b-2 border-[#27272A]">
          <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#A1A1AA]">
            Recent Transactions
          </h3>
          <button className="text-xs font-bold text-[#6D28FF] hover:text-[#7C3AED] transition-colors">
            View All
          </button>
        </div>
        <div>
          {mockTransactions.map((tx, i) => (
            <motion.div
              key={tx.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-4 px-5 py-4 border-b-2 border-[#1E1E22] last:border-b-0 hover:bg-[#18181B] transition-colors"
            >
              {/* Type Icon */}
              <div
                className={`h-8 w-8 border-2 flex items-center justify-center shrink-0 ${
                  tx.type === 'tip'
                    ? 'border-[#4ADE80]/30 text-[#4ADE80]'
                    : tx.type === 'buy'
                    ? 'border-[#6D28FF]/30 text-[#6D28FF]'
                    : 'border-[#F97316]/30 text-[#F97316]'
                }`}
              >
                {tx.type === 'tip' ? (
                  <Zap className="h-4 w-4" />
                ) : tx.type === 'buy' ? (
                  <ArrowUpRight className="h-4 w-4" />
                ) : (
                  <ArrowDownRight className="h-4 w-4" />
                )}
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-[#F5F5F5]">
                  <span className="text-[#A1A1AA]">@{tx.from.username}</span>
                  {' '}
                  {tx.type === 'tip' ? 'tipped' : tx.type === 'buy' ? 'bought' : 'sold'}
                  {tx.tokenAmount && (
                    <span className="text-[#6D28FF]"> {formatNumber(tx.tokenAmount)} {tx.tokenSymbol}</span>
                  )}
                </p>
                <p className="text-xs text-[#52525B]">{timeAgo(tx.timestamp)}</p>
              </div>

              {/* Amount */}
              <span
                className={`text-sm font-black tabular-nums ${
                  tx.type === 'sell' ? 'text-[#F97316]' : 'text-[#4ADE80]'
                }`}
              >
                {tx.type === 'sell' ? '-' : '+'}${tx.amount.toFixed(2)}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
