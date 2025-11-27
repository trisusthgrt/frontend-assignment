import { useState } from 'react';
import './People.css';
import { 
  DownloadIcon, 
  FilterIcon, 
  PlusIcon, 
  GridIcon, 
  ListIcon, 
  OrgChartIcon,
  SearchIcon,
  PaginationLeftArrow,
  PaginationRightArrow,
  ChevronDownIcon
} from './Icons';

// Initial employees matching the design
const initialEmployees = [
  { id: 1, name: 'Ethan Lee', role: 'IT Specialist', status: 'online', avatar: 'https://i.pravatar.cc/150?img=1' },
  { id: 2, name: 'Emily Baker', role: 'Marketing Manager', status: 'online', avatar: 'https://i.pravatar.cc/150?img=5' },
  { id: 3, name: 'Micheal Shaun', role: 'Sales Director', status: 'online', avatar: 'https://i.pravatar.cc/150?img=10' },
  { id: 4, name: 'Liam Carter', role: 'Product Designer', status: 'online', avatar: 'https://i.pravatar.cc/150?img=6' },
  { id: 5, name: 'Grace Kim', role: 'Customer Lead', status: 'offline', avatar: 'https://i.pravatar.cc/150?img=9' },
  { id: 6, name: 'Noah Williams', role: 'Finance Head', status: 'online', avatar: 'https://i.pravatar.cc/150?img=11' },
  { id: 7, name: 'Isabella Rossi', role: 'Operations Manager', status: 'online', avatar: 'https://i.pravatar.cc/150?img=7' },
  { id: 8, name: 'Ava Thompson', role: 'HR Executive', status: 'online', avatar: 'https://i.pravatar.cc/150?img=8' },
];

// Generate additional employees to reach 500 total
const generateEmployees = () => {
  const roles = ['Developer', 'Designer', 'Manager', 'Analyst', 'Specialist', 'Lead', 'Executive', 'Director', 'Coordinator', 'Assistant'];
  const firstNames = ['James', 'Sophia', 'Oliver', 'Charlotte', 'William', 'Amelia', 'Henry', 'Mia', 'Alexander', 'Harper', 'Daniel', 'Evelyn', 'Matthew', 'Abigail', 'David', 'Emily', 'Joseph', 'Elizabeth', 'Samuel', 'Sofia'];
  const lastNames = ['Wilson', 'Brown', 'Davis', 'Miller', 'Moore', 'Taylor', 'Anderson', 'Thomas', 'Jackson', 'White', 'Harris', 'Martin', 'Thompson', 'Garcia', 'Martinez', 'Robinson', 'Clark', 'Rodriguez', 'Lewis', 'Lee'];
  
  const employees = [...initialEmployees];
  
  for (let i = initialEmployees.length + 1; i <= 500; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const role = roles[Math.floor(Math.random() * roles.length)];
    const status = Math.random() > 0.2 ? 'online' : 'offline';
    const imgId = (i % 70) + 1; // Cycle through avatar images
    
    employees.push({
      id: i,
      name: `${firstName} ${lastName}`,
      role: role,
      status: status,
      avatar: `https://i.pravatar.cc/150?img=${imgId}`
    });
  }
  
  return employees;
};

const employees = generateEmployees();

function People() {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(100);

  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const displayedEmployees = filteredEmployees.slice(startIndex, endIndex);
  const totalEmployees = filteredEmployees.length;

  return (
    <div className="people-page">
      <div className="people-controls">
        <div className="search-container">
          <div className="search-frame">
            <svg
              className="search-frame-svg"
              width="272"
              height="21"
              viewBox="0 0 272 21"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M6.66667 13.8333C9.244 13.8333 11.3333 11.744 11.3333 9.16667C11.3333 6.58934 9.244 4.5 6.66667 4.5C4.08934 4.5 2 6.58934 2 9.16667C2 11.744 4.08934 13.8333 6.66667 13.8333Z" stroke="#3D3936" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M10 12.5L14 16.5" stroke="#3D3936" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M31.514 16.168C30.352 16.168 29.274 15.874 28.602 15.58V14.25C29.316 14.6 30.352 14.964 31.444 14.964C32.704 14.964 33.642 14.446 33.642 13.522C33.642 12.584 33.096 12.08 31.402 11.492C29.47 10.82 28.56 9.994 28.56 8.454C28.56 6.746 29.988 5.752 31.92 5.752C32.928 5.752 33.866 6.018 34.426 6.27V7.544C33.866 7.25 32.9 6.956 31.99 6.956C30.744 6.956 29.876 7.516 29.876 8.412C29.876 9.238 30.366 9.826 32.088 10.428C34.02 11.128 34.958 11.912 34.958 13.424C34.958 15.146 33.628 16.168 31.514 16.168ZM39.2872 8.832C41.3452 8.832 42.4512 10.372 42.4512 12.094C42.4512 12.374 42.4232 12.64 42.4232 12.78H37.2152V12.794C37.2572 14.166 38.1812 15.034 39.6512 15.034C40.6032 15.034 41.5972 14.754 42.1852 14.376V15.566C41.6392 15.874 40.7012 16.168 39.5672 16.168C37.3552 16.168 35.8572 14.67 35.8572 12.5C35.8572 10.386 37.3552 8.832 39.2872 8.832ZM41.1632 11.856C41.1772 10.848 40.5192 9.924 39.2732 9.924C38.0692 9.924 37.3412 10.848 37.2292 11.856H41.1632ZM44.0216 10.554V9.35C44.4136 9.14 45.3376 8.832 46.4856 8.832C48.4596 8.832 49.4256 9.784 49.4256 11.534V16H48.2216L48.2076 15.174C48.1936 14.838 48.2496 14.614 48.2496 14.614H48.2216C48.1376 14.81 47.3676 16.168 45.7856 16.168C44.4976 16.168 43.5736 15.398 43.5736 14.11C43.5736 12.402 45.2116 11.548 48.1376 11.954V11.604C48.1376 10.386 47.4096 9.966 46.3036 9.966C45.3376 9.966 44.4416 10.302 44.0216 10.554ZM46.0096 15.118C47.1996 15.118 48.1096 13.956 48.1096 12.864C45.8276 12.5 44.8616 13.116 44.8616 14.068C44.8616 14.684 45.3096 15.118 46.0096 15.118ZM51.3458 16V9H52.5638L52.5778 9.98C52.5918 10.246 52.5498 10.456 52.5638 10.498H52.5778C52.9838 9.504 53.7258 8.832 54.7338 8.832C54.9298 8.832 55.0978 8.86 55.1538 8.874V10.134C55.0978 10.12 54.9718 10.092 54.7898 10.092C53.4318 10.092 52.6478 11.59 52.6478 12.948V16H51.3458ZM57.2241 12.5C57.2241 13.97 58.2041 15.006 59.6181 15.006C60.5841 15.006 61.3121 14.656 61.7461 14.39V15.608C61.3261 15.832 60.6401 16.168 59.5481 16.168C57.3921 16.168 55.8941 14.614 55.8941 12.5C55.8941 10.386 57.3921 8.832 59.5481 8.832C60.6261 8.832 61.2841 9.154 61.7041 9.378V10.61C61.2141 10.302 60.5281 9.994 59.6181 9.994C58.2181 9.994 57.2241 11.03 57.2241 12.5ZM63.3252 16V5.92H64.6132V9.812C64.6132 10.134 64.5712 10.4 64.5712 10.512H64.5852C64.8792 9.882 65.7332 8.832 67.2172 8.832C68.9392 8.832 69.6112 9.854 69.6112 11.604V16H68.3092V11.87C68.3092 10.904 68.1412 10.036 66.9792 10.036C65.6072 10.036 64.6272 11.128 64.6272 12.556V16H63.3252ZM75.0835 16V5.92H76.3855V9.532C76.3855 9.896 76.3435 10.106 76.3435 10.106H76.3715C76.7495 9.448 77.6735 8.832 78.8075 8.832C80.6275 8.832 82.0275 10.302 82.0275 12.5C82.0275 14.67 80.6275 16.168 78.7795 16.168C77.6455 16.168 76.6655 15.44 76.3015 14.656H76.2735C76.2735 14.656 76.3155 14.866 76.3155 15.174L76.2875 16H75.0835ZM78.5975 9.966C77.5475 9.966 76.3995 10.75 76.3995 12.5C76.3995 14.25 77.5475 15.034 78.5975 15.034C79.8995 15.034 80.7675 13.956 80.7675 12.5C80.7675 11.016 79.8995 9.966 78.5975 9.966ZM82.4159 19.122V18.044C82.5699 18.086 82.8219 18.128 83.1719 18.128C84.2919 18.128 84.8519 17.19 85.3839 15.916L82.4579 9H83.8999L84.8799 11.534C85.2719 12.556 85.6919 13.578 86.0559 14.6C86.4059 13.802 86.9099 12.402 87.2459 11.534L88.2119 9H89.6539L86.8959 15.678C85.9439 17.974 85.1599 19.248 83.3119 19.248C82.9479 19.248 82.5699 19.192 82.4159 19.122ZM100.535 16H94.1374V5.92H100.325V7.054H95.4814V10.33H99.5694V11.464H95.4814V14.866H100.535V16ZM102.087 9H103.305L103.333 9.98C103.333 10.274 103.291 10.484 103.277 10.512H103.305C103.683 9.546 104.691 8.832 105.867 8.832C106.889 8.832 107.743 9.406 107.967 10.428H107.981C108.415 9.56 109.339 8.832 110.417 8.832C112.153 8.832 112.867 9.84 112.867 11.604V16H111.565V11.856C111.565 10.848 111.313 10.036 110.249 10.036C108.751 10.036 108.135 11.436 108.135 12.752V16H106.833V11.842C106.833 10.904 106.651 10.036 105.545 10.036C104.075 10.036 103.389 11.408 103.389 12.752V16H102.087V9ZM114.918 19.08V9H116.122L116.15 9.728C116.15 10.036 116.108 10.246 116.108 10.246H116.136C116.5 9.518 117.48 8.832 118.614 8.832C120.462 8.832 121.862 10.33 121.862 12.5C121.862 14.698 120.462 16.168 118.642 16.168C117.508 16.168 116.584 15.51 116.206 14.796H116.178C116.178 14.796 116.22 15.006 116.22 15.37V19.08H114.918ZM118.432 15.034C119.734 15.034 120.602 13.984 120.602 12.5C120.602 11.044 119.734 9.966 118.432 9.966C117.382 9.966 116.234 10.75 116.234 12.5C116.234 14.25 117.382 15.034 118.432 15.034ZM123.402 14.208V5.92H124.704V13.942C124.704 14.698 124.942 15.006 125.516 15.006C125.796 15.006 126.048 14.95 126.132 14.922V16.042C126.048 16.07 125.698 16.168 125.194 16.168C124.158 16.168 123.402 15.622 123.402 14.208ZM130.466 8.832C132.552 8.832 134.078 10.386 134.078 12.5C134.078 14.614 132.552 16.168 130.466 16.168C128.394 16.168 126.868 14.614 126.868 12.5C126.868 10.386 128.394 8.832 130.466 8.832ZM130.466 15.034C131.824 15.034 132.818 13.984 132.818 12.5C132.818 11.016 131.824 9.966 130.466 9.966C129.122 9.966 128.128 11.016 128.128 12.5C128.128 13.984 129.122 15.034 130.466 15.034ZM134.474 19.122V18.044C134.628 18.086 134.88 18.128 135.23 18.128C136.35 18.128 136.91 17.19 137.442 15.916L134.516 9H135.958L136.938 11.534C137.33 12.556 137.75 13.578 138.114 14.6C138.464 13.802 138.968 12.402 139.304 11.534L140.27 9H141.712L138.954 15.678C138.002 17.974 137.218 19.248 135.37 19.248C135.006 19.248 134.628 19.192 134.474 19.122ZM145.57 8.832C147.628 8.832 148.734 10.372 148.734 12.094C148.734 12.374 148.706 12.64 148.706 12.78H143.498V12.794C143.54 14.166 144.464 15.034 145.934 15.034C146.886 15.034 147.88 14.754 148.468 14.376V15.566C147.922 15.874 146.984 16.168 145.85 16.168C143.638 16.168 142 14.67 142 12.5C142.14 10.386 143.638 8.832 145.57 8.832ZM147.446 11.856C147.46 10.848 146.802 9.924 145.556 9.924C144.352 9.924 143.624 10.848 143.512 11.856H147.446ZM153.288 8.832C155.346 8.832 156.452 10.372 156.452 12.094C156.452 12.374 156.424 12.64 156.424 12.78H151.216V12.794C151.258 14.166 152.182 15.034 153.652 15.034C154.604 15.034 155.598 14.754 156.186 14.376V15.566C155.64 15.874 154.702 16.168 153.568 16.168C151.356 16.168 149.858 14.67 149.858 12.5C149.858 10.386 151.356 8.832 153.288 8.832ZM155.164 11.856C155.178 10.848 154.52 9.924 153.274 9.924C152.07 9.924 151.342 10.848 151.23 11.856H155.164ZM169.501 16.168H169.487L163.229 9.378L162.907 9.028V16H161.563V5.752H161.577L167.835 12.542L168.157 12.892V5.92H169.501V16.168ZM171.612 10.554V9.35C172.004 9.14 172.928 8.832 174.076 8.832C176.05 8.832 177.016 9.784 177.016 11.534V16H175.812L175.798 15.174C175.784 14.838 175.84 14.614 175.84 14.614H175.812C175.728 14.81 174.958 16.168 173.376 16.168C172.088 16.168 171.164 15.398 171.164 14.11C171.164 12.402 172.802 11.548 175.728 11.954V11.604C175.728 10.386 175 9.966 173.894 9.966C172.928 9.966 172.032 10.302 171.612 10.554ZM173.6 15.118C174.79 15.118 175.7 13.956 175.7 12.864C173.418 12.5 172.452 13.116 172.452 14.068C172.452 14.684 172.9 15.118 173.6 15.118ZM179.035 9H180.253L180.281 9.98C180.281 10.274 180.239 10.484 180.225 10.512H180.253C180.631 9.546 181.639 8.832 182.815 8.832C183.837 8.832 184.691 9.406 184.915 10.428H184.929C185.363 9.56 186.287 8.832 187.365 8.832C189.101 8.832 189.815 9.84 189.815 11.604V16H188.513V11.856C188.513 10.848 188.261 10.036 187.197 10.036C185.699 10.036 185.083 11.436 185.083 12.752V16H183.781V11.842C183.781 10.904 183.599 10.036 182.493 10.036C181.023 10.036 180.337 11.408 180.337 12.752V16H179.035V9ZM194.558 8.832C196.616 8.832 197.722 10.372 197.722 12.094C197.722 12.374 197.694 12.64 197.694 12.78H192.486V12.794C192.528 14.166 193.452 15.034 194.922 15.034C195.874 15.034 196.868 14.754 197.456 14.376V15.566C196.91 15.874 195.972 16.168 194.838 16.168C192.626 16.168 191.128 14.67 191.128 12.5C191.128 10.386 192.626 8.832 194.558 8.832ZM196.434 11.856C196.448 10.848 195.79 9.924 194.544 9.924C193.34 9.924 192.612 10.848 192.5 11.856H196.434ZM205.787 8.832C207.873 8.832 209.399 10.386 209.399 12.5C209.399 14.614 207.873 16.168 205.787 16.168C203.715 16.168 202.189 14.614 202.189 12.5C202.189 10.386 203.715 8.832 205.787 8.832ZM205.787 15.034C207.145 15.034 208.139 13.984 208.139 12.5C208.139 11.016 207.145 9.966 205.787 9.966C204.443 9.966 203.449 11.016 203.449 12.5C203.449 13.984 204.443 15.034 205.787 15.034ZM210.985 16V9H212.203L212.217 9.98C212.231 10.246 212.189 10.456 212.203 10.498H212.217C212.623 9.504 213.365 8.832 214.373 8.832C214.569 8.832 214.737 8.86 214.793 8.874V10.134C214.737 10.12 214.611 10.092 214.429 10.092C213.071 10.092 212.287 11.59 212.287 12.948V16H210.985ZM227.526 16.168H227.512L221.254 9.378L220.932 9.028V16H219.588V5.752H219.602L225.86 12.542L226.182 12.892V5.92H227.526V16.168ZM235.854 16H234.636L234.608 15.02C234.608 14.726 234.664 14.516 234.664 14.488H234.636C234.37 15.118 233.474 16.168 232.032 16.168C230.31 16.168 229.638 15.146 229.638 13.396V9H230.94V13.13C230.94 14.096 231.108 14.964 232.27 14.964C233.6 14.964 234.552 13.872 234.552 12.444V9H235.854V16ZM238.127 9H239.345L239.373 9.98C239.373 10.274 239.331 10.484 239.317 10.512H239.345C239.723 9.546 240.731 8.832 241.907 8.832C242.929 8.832 243.783 9.406 244.007 10.428H244.021C244.455 9.56 245.379 8.832 246.457 8.832C248.193 8.832 248.907 9.84 248.907 11.604V16H247.605V11.856C247.605 10.848 247.353 10.036 246.289 10.036C244.791 10.036 244.175 11.436 244.175 12.752V16H242.873V11.842C242.873 10.904 242.691 10.036 241.585 10.036C240.115 10.036 239.429 11.408 239.429 12.752V16H238.127V9ZM250.944 16V5.92H252.246V9.532C252.246 9.896 252.204 10.106 252.204 10.106H252.232C252.61 9.448 253.534 8.832 254.668 8.832C256.488 8.832 257.888 10.302 257.888 12.5C257.888 14.67 256.488 16.168 254.64 16.168C253.506 16.168 252.526 15.44 252.162 14.656H252.134C252.134 14.656 252.176 14.866 252.176 15.174L252.148 16H250.944ZM254.458 9.966C253.408 9.966 252.26 10.75 252.26 12.5C252.26 14.25 253.408 15.034 254.458 15.034C255.76 15.034 256.628 13.956 256.628 12.5C256.628 11.016 255.76 9.966 254.458 9.966ZM262.475 8.832C264.533 8.832 265.639 10.372 265.639 12.094C265.639 12.374 265.611 12.64 265.611 12.78H260.403V12.794C260.445 14.166 261.369 15.034 262.839 15.034C263.791 15.034 264.785 14.754 265.373 14.376V15.566C264.827 15.874 263.889 16.168 262.755 16.168C260.543 16.168 259.045 14.67 259.045 12.5C259.045 10.386 260.543 8.832 262.475 8.832ZM264.351 11.856C264.365 10.848 263.707 9.924 262.461 9.924C261.257 9.924 260.529 10.848 260.417 11.856H264.351ZM267.185 16V9H268.403L268.417 9.98C268.431 10.246 268.389 10.456 268.403 10.498H268.417C268.823 9.504 269.565 8.832 270.573 8.832C270.769 8.832 270.937 8.86 270.993 8.874V10.134C270.937 10.12 270.811 10.092 270.629 10.092C269.271 10.092 268.487 11.59 268.487 12.948V16H267.185Z" fill="#3D3936" fillOpacity="0.6"/>
            </svg>
            <div className="search-bar">
              <SearchIcon className="search-bar-icon" />
              <input
                type="text"
                className="search-bar-input"
                placeholder="Search by Employee Name or Number"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="action-frame">
          <button className="action-pill" aria-label="Download" title="Download">
            <DownloadIcon />
          </button>
          <button className="action-pill" aria-label="Filter" title="Filter">
            <FilterIcon />
          </button>
          <button className="action-pill dark" aria-label="Add" title="Add">
            <PlusIcon />
          </button>
          <div className="action-composite">
            <div className="composite-left">
              <button 
                className={`composite-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                title="Grid view"
              >
                <GridIcon />
              </button>
              <button 
                className={`composite-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
                aria-label="List view"
                title="List view"
              >
                <ListIcon />
              </button>
            </div>
            <div className="composite-right">
              <button className="composite-btn" aria-label="Org chart view" title="Org chart view">
                <OrgChartIcon />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className={`employees-container ${viewMode}`}>
        {displayedEmployees.map((employee) => (
          <div key={employee.id} className="employee-card">
            <div className="employee-avatar-container">
              <img 
                src={employee.avatar} 
                alt={employee.name}
                className="employee-avatar"
              />
              <span className={`status-dot ${employee.status}`}></span>
            </div>
            <div className="employee-info">
              <div className="employee-name">{employee.name}</div>
              <div className="employee-role">{employee.role}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="pagination-frame">
        <div className="pagination-rows">
          <span className="rows-label">Rows per page:</span>
          <div className="rows-select-wrapper">
            <span className="rows-value">{rowsPerPage}</span>
            <ChevronDownIcon className="rows-chevron" />
            <select 
              className="rows-select"
              value={rowsPerPage}
              onChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              aria-label="Rows per page"
            >
              <option value={50}>50</option>
              <option value={100}>100</option>
              <option value={200}>200</option>
            </select>
          </div>
        </div>

        <div className="pagination-info">
          {startIndex + 1}-{Math.min(endIndex, totalEmployees)} of {totalEmployees}
        </div>

        <div className="pagination-controls">
          <button 
            className="pagination-btn"
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            aria-label="Previous page"
          >
            <PaginationLeftArrow />
          </button>
          <button 
            className="pagination-btn"
            onClick={() => setCurrentPage(prev => prev + 1)}
            disabled={endIndex >= totalEmployees}
            aria-label="Next page"
          >
            <PaginationRightArrow />
          </button>
        </div>
      </div>
    </div>
  );
}

export default People;

