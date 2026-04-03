import React from 'react';
import { 
  Download, 
  UserPlus, 
  ChevronDown, 
  MoreHorizontal, 
  ChevronLeft, 
  ChevronRight, 
  ShieldCheck, 
  AlertTriangle, 
  Clock, 
  TrendingUp,
  ExternalLink
} from 'lucide-react';
import { motion } from 'motion/react';

export default function AdminPanel() {
  const stats = [
    { label: 'Active Archivists', value: '1,284', trend: '+12%', trendColor: 'text-blue-600' },
    { label: 'Pending Mastery', value: '42', sub: 'Requires Review', trendColor: 'text-on-surface-variant' },
    { label: 'Platform Retention', value: '98.2%', sub: 'Optimal', trendColor: 'text-blue-600' },
    { label: 'Database Growth', value: '4.2k', sub: 'New words/mo', trendColor: 'text-on-surface-variant' },
  ];

  const users = [
    { 
      name: 'Julian Vane', 
      email: 'j.vane@intelledger.edu', 
      roles: ['SENIOR', 'CURATOR'], 
      status: 'Active', 
      followUp: '—',
      avatar: 'https://picsum.photos/seed/julian/100/100'
    },
    { 
      name: 'Elena Rossi', 
      email: 'e.rossi@ledger.com', 
      roles: ['LEXICAL', 'EDITOR'], 
      status: 'Active', 
      followUp: 'OVERDUE REVIEW',
      followUpType: 'error',
      avatar: 'https://picsum.photos/seed/elena/100/100'
    },
    { 
      name: 'Marcus Sterling', 
      email: 'm.sterling@archive.org', 
      roles: ['ADMIN'], 
      status: 'Suspended', 
      followUp: 'Security Audit',
      avatar: 'MS'
    },
    { 
      name: 'Sienna Loft', 
      email: 's.loft@intelledger.edu', 
      roles: ['CONTRIBUTOR'], 
      status: 'Active', 
      followUp: 'ONBOARDING',
      followUpType: 'info',
      avatar: 'https://picsum.photos/seed/sienna/100/100'
    },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-10 space-y-10"
    >
      <section className="flex justify-between items-start">
        <div className="space-y-2">
          <h2 className="text-4xl font-bold tracking-tight text-on-surface">Registry Management</h2>
          <p className="text-on-surface-variant text-lg max-w-2xl leading-relaxed">
            Orchestrate platform access and curate the hierarchy of linguistic contributors. 
            Manage permissions, audit active states, and follow up on pending masteries.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface-container-highest text-on-surface font-bold text-sm editorial-shadow hover:bg-surface-container transition-colors">
            <Download size={18} />
            Export Ledger
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-white font-bold text-sm editorial-shadow hover:bg-primary-dim transition-colors">
            <UserPlus size={18} />
            Add New Contributor
          </button>
        </div>
      </section>

      <div className="grid grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-surface-container-low p-6 rounded-xl editorial-shadow border border-outline-variant/5">
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-4">{stat.label}</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-on-surface">{stat.value}</span>
              {stat.trend && <span className={`text-xs font-bold ${stat.trendColor}`}>{stat.trend}</span>}
              {stat.sub && <span className="text-[10px] font-medium text-on-surface-variant">{stat.sub}</span>}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-6">
        <div className="flex justify-between items-center px-2">
          <div className="flex gap-4">
            <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-lowest rounded-lg text-xs font-bold editorial-shadow border border-outline-variant/10">
              <MoreHorizontal size={14} className="rotate-90" />
              All Roles
              <ChevronDown size={14} />
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-lowest rounded-lg text-xs font-bold editorial-shadow border border-outline-variant/10">
              <Clock size={14} />
              Sort by: Recent
              <ChevronDown size={14} />
            </button>
          </div>
          <p className="text-xs text-on-surface-variant font-medium">Displaying 1-10 of 1,284 users</p>
        </div>

        <div className="bg-surface-container-lowest rounded-xl overflow-hidden editorial-shadow border border-outline-variant/10">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low/30 border-b border-outline-variant/10">
                <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">User Name</th>
                <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Role</th>
                <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Account Status</th>
                <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Follow-up</th>
                <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, i) => (
                <tr key={i} className="group hover:bg-surface-container-low/20 transition-colors border-b border-outline-variant/5 last:border-0">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      {user.avatar.length > 2 ? (
                        <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover editorial-shadow" referrerPolicy="no-referrer" />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                          {user.avatar}
                        </div>
                      )}
                      <div>
                        <div className="font-bold text-on-surface group-hover:text-primary transition-colors">{user.name}</div>
                        <div className="text-[10px] text-on-surface-variant font-medium">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex flex-col gap-1">
                      {user.roles.map((role, ri) => (
                        <span key={ri} className="inline-block px-2 py-0.5 bg-primary/5 text-primary text-[9px] font-bold rounded uppercase w-fit">
                          {role}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${user.status === 'Active' ? 'bg-blue-600' : 'bg-on-surface-variant/40'}`} />
                      <span className="text-xs font-medium text-on-surface">{user.status}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    {user.followUpType === 'error' ? (
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-error/5 text-error rounded-lg w-fit">
                        <AlertTriangle size={12} />
                        <span className="text-[9px] font-bold uppercase tracking-wider">{user.followUp}</span>
                      </div>
                    ) : user.followUpType === 'info' ? (
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/5 text-primary rounded-lg w-fit">
                        <TrendingUp size={12} />
                        <span className="text-[9px] font-bold uppercase tracking-wider">{user.followUp}</span>
                      </div>
                    ) : (
                      <span className="text-xs text-on-surface-variant/60">{user.followUp}</span>
                    )}
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="px-8 py-4 bg-surface-container-low/10 flex justify-between items-center">
            <button className="flex items-center gap-2 text-xs font-bold text-on-surface-variant hover:text-primary transition-colors">
              <ChevronLeft size={16} />
              Previous
            </button>
            <div className="flex gap-2">
              {[1, 2, 3, '...', 128].map((p, i) => (
                <button 
                  key={i}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    p === 1 ? 'bg-primary text-white editorial-shadow' : 'text-on-surface-variant hover:bg-surface-container'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-2 text-xs font-bold text-on-surface-variant hover:text-primary transition-colors">
              Next
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-8">
        <div className="col-span-2 bg-surface-container-lowest p-8 rounded-xl editorial-shadow border-l-4 border-primary space-y-6">
          <div className="flex justify-between items-center">
            <div className="space-y-1">
              <h4 className="text-xl font-bold tracking-tight">System Health Audit</h4>
              <p className="text-xs text-on-surface-variant">Last verification: 12 minutes ago by CloudMaster-3</p>
            </div>
            <ShieldCheck size={24} className="text-primary" />
          </div>
          <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '88%' }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="h-full bg-primary" 
            />
          </div>
          <div className="flex justify-between items-end">
            <div className="space-y-1">
              <p className="text-sm font-bold">Database Integrity</p>
              <p className="text-xs text-on-surface-variant">99.9% of lexical entries verified</p>
            </div>
            <button className="text-xs font-bold text-primary hover:underline">Re-scan Ledger</button>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-8 rounded-xl editorial-shadow space-y-6">
          <h4 className="text-xl font-bold tracking-tight">Quick Insights</h4>
          <div className="space-y-4">
            {[
              { color: 'bg-error', text: '3 Failed login attempts (Global)' },
              { color: 'bg-blue-600', text: 'New Senior Curator promoted' },
              { color: 'bg-on-surface-variant/40', text: '12 Account updates pending sync' },
            ].map((insight, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${insight.color}`} />
                <p className="text-xs font-medium text-on-surface">{insight.text}</p>
              </div>
            ))}
          </div>
          <button className="flex items-center gap-2 text-xs font-bold text-primary hover:gap-3 transition-all pt-4">
            Full Audit Log <ExternalLink size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
