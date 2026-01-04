import { Link } from "react-router-dom";

const Sidebar = ({ tabs = [], activeTab, setActiveTab, showAdmin = true }) => {
  return (
    <div className="space-y-2">
      {showAdmin && (
        <Link
          to="/admin"
          className="w-full flex items-center gap-3 px-4 py-4 rounded-lg bg-sidebar-muted text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground font-medium transition-colors mb-2"
          style={{ border: '1px solid #e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'flex-start' }}
        >
          <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          Admin Panel
        </Link>
      )}
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className="w-full text-left px-4 py-4 rounded-lg transition-all duration-200 font-medium flex items-center gap-3 group"
          style={{
            backgroundColor: activeTab === tab.id ? "var(--accent)" : "transparent",
            color: activeTab === tab.id ? "white" : "var(--text-muted)",
            borderLeft:
              activeTab === tab.id ? `3px solid var(--primary)` : "3px solid transparent",
          }}
        >
          <span className="text-lg">{tab.icon}</span>
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default Sidebar;
