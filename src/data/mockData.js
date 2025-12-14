export const statsData = [
  {
    id: 1,
    title: 'ORDERS',
    value: '1,587',
    change: '+11%',
    changeType: 'positive',
    icon: 'package',
  },
  {
    id: 2,
    title: 'REVENUE',
    value: '$46,782',
    change: '-34%',
    changeType: 'negative',
    icon: 'layers',
  },
  {
    id: 3,
    title: 'AVERAGE PRICE',
    value: '$15.9',
    change: '0%',
    changeType: 'neutral',
    icon: 'tag',
  },
  {
    id: 4,
    title: 'PRODUCT SOLD',
    value: '1890',
    change: '+89%',
    changeType: 'positive',
    icon: 'shopping-bag',
  },
];

export const monthlyEarningsData = {
  marketplace: 56241,
  totalIncome: 23651,
  salesData: [
    { name: 'In-Store Sales', value: 48.4 },
    { name: 'Download Sales', value: 19.4 },
    { name: 'Mail-Order Sales', value: 32.3 },
  ],
};

export const emailSentChartConfig = {
  statsData: [
    { value: '$ 894256', label: 'Marketplace' },
    { value: '$ 56210', label: 'Total Income' },
    { value: '$ 8974', label: 'Last Month' },
  ],
  gradients: [
    { id: 'colorMarketplace', color: '#5097A5' },
    { id: 'colorIncome', color: '#8B7DD8' },
    { id: 'colorMonth', color: '#6B7B8C' },
  ],
  areas: [
    { dataKey: 'marketplace', fill: 'url(#colorMarketplace)' },
    { dataKey: 'totalIncome', fill: 'url(#colorIncome)' },
    { dataKey: 'lastMonth', fill: 'url(#colorMonth)' },
  ],
};

export const languages = [
  { flag: '🇪🇸', name: 'Spanish', icon: 'assets/icons/es.jpg' },
  { flag: '🇩🇪', name: 'German', icon: 'assets/icons/de.jpg' },
  { flag: '🇮🇹', name: 'Italian', icon: 'assets/icons/it.jpg' },
  { flag: '🇷🇺', name: 'Russian', icon: 'assets/icons/ru.jpg' },
  { flag: '🇺🇸', name: 'English', icon: 'assets/icons/us.jpg' },
];

export const navMenuItems = [
  { label: 'Dashboard', hasDropdown: false },
  {
    label: 'Email',
    hasDropdown: true,
    submenu: [
      { label: 'Inbox' },
      { label: 'Read Email' },
      { label: 'Email Compose' },
    ],
  },
  {
    label: 'UI Elements',
    hasDropdown: true,
    submenu: [
      { label: 'Alerts' },
      { label: 'Buttons' },
      { label: 'Badge' },
      { label: 'Cards' },
      { label: 'Carousel' },
      { label: 'Dropdowns' },
      { label: 'Grid' },
      { label: 'Images' },
      { label: 'Lightbox' },
      { label: 'Modals' },
      { label: 'Pagination' },
      { label: 'Popover & Tooltips' },
      { label: 'Tabs & Accordions' },
      { label: 'Typography' },
      { label: 'Video' },
      { label: 'Utilities' },
      { label: 'Colors' },
      { label: 'Offcanvas' },
    ],
  },
  {
    label: 'Forms',
    hasDropdown: true,
    submenu: [
      { label: 'Form Elements' },
      { label: 'Form Validation' },
      { label: 'Form Advanced' },
      { label: 'Form Editors' },
      { label: 'Form File Upload' },
      { label: 'Form Xeditable' },
    ],
  },
  {
    label: 'More',
    hasDropdown: true,
    submenu: [
      { label: 'Calendar' },
      { label: 'Chat' },
      { label: 'Kanban' },
      {
        label: 'Icons',
        hasSubmenu: true,
        items: [
          { label: 'Material Design' },
          { label: 'Ion Icons' },
          { label: 'Font Awesome' },
          { label: 'Themify Icons' },
          { label: 'Dripicons' },
          { label: 'Typicons Icons' },
        ],
      },
      {
        label: 'Tables',
        hasSubmenu: true,
        items: [
          { label: 'Basic Tables' },
          { label: 'Data Tables' },
          { label: 'Responsive Table' },
          { label: 'Editable Table' },
        ],
      },
      {
        label: 'Maps',
        hasSubmenu: true,
        items: [{ label: 'Google Maps' }, { label: 'Vector Maps' }],
      },
      { label: 'Range Slider' },
      { label: 'Session Timeout' },
    ],
  },
  {
    label: 'Charts',
    hasDropdown: true,
    submenu: [
      { label: 'Apex charts' },
      { label: 'Chartjs Chart' },
      { label: 'Sparkline Chart' },
      { label: 'C3 Chart' },
      { label: 'Jquery Knob Chart' },
    ],
  },
  {
    label: 'Pages',
    hasDropdown: true,
    submenu: [
      { label: 'Timeline' },
      { label: 'Invoice' },
      { label: 'Directory' },
      { label: 'Login' },
      { label: 'Register' },
      { label: 'Recover Password' },
      { label: 'Lock Screen' },
      { label: 'Blank Page' },
      { label: 'Error 404' },
      { label: 'Error 500' },
    ],
  },
];

export const emailSentData = [
  { year: '2011', marketplace: 0, totalIncome: 0, lastMonth: 0 },
  { year: '2012', marketplace: 150, totalIncome: 45, lastMonth: 15 },
  { year: '2013', marketplace: 60, totalIncome: 150, lastMonth: 195 },
  { year: '2014', marketplace: 180, totalIncome: 36, lastMonth: 21 },
  { year: '2015', marketplace: 90, totalIncome: 60, lastMonth: 360 },
  { year: '2016', marketplace: 75, totalIncome: 240, lastMonth: 120 },
  { year: '2017', marketplace: 30, totalIncome: 30, lastMonth: 30 },
];

export const monthlyEarningsBarData = [
  { month: '2005', marketplace: 120, totalIncome: 80 },
  { month: '2006', marketplace: 200, totalIncome: 150 },
  { month: '2007', marketplace: 180, totalIncome: 130 },
  { month: '2008', marketplace: 220, totalIncome: 160 },
  { month: '2009', marketplace: 140, totalIncome: 100 },
  { month: '2010', marketplace: 160, totalIncome: 110 },
  { month: '2011', marketplace: 180, totalIncome: 130 },
  { month: '2012', marketplace: 140, totalIncome: 95 },
  { month: '2013', marketplace: 190, totalIncome: 140 },
  { month: '2014', marketplace: 160, totalIncome: 115 },
  { month: '2015', marketplace: 220, totalIncome: 170 },
  { month: '2016', marketplace: 150, totalIncome: 100 },
];

export const latestTransactions = [
  {
    id: 1,
    name: 'Herbert C. Patton',
    avatar: '👤',
    amount: '$14,584',
    date: '5/12/2016',
    status: 'Confirm',
    statusColor: 'green',
  },
  {
    id: 2,
    name: 'Mathias N. Klausen',
    avatar: '👤',
    amount: '$8,541',
    date: '10/11/2016',
    status: 'Waiting payment',
    statusColor: 'yellow',
  },
  {
    id: 3,
    name: 'Nikolaj S. Henriksen',
    avatar: '👤',
    amount: '$954',
    date: '8/11/2016',
    status: 'Confirm',
    statusColor: 'green',
  },
  {
    id: 4,
    name: 'Lasse C. Overgaard',
    avatar: '👤',
    amount: '$44,584',
    date: '7/11/2016',
    status: 'Payment expired',
    statusColor: 'red',
  },
  {
    id: 5,
    name: 'Kasper S. Jessen',
    avatar: '👤',
    amount: '$8,844',
    date: '1/11/2016',
    status: 'Confirm',
    statusColor: 'green',
  },
];

export const statusColors = {
  green:
    'bg-green-500/10 text-green-600 dark:bg-green-500/20 dark:text-green-400',
  yellow:
    'bg-yellow-500/10 text-yellow-600 dark:bg-yellow-500/20 dark:text-yellow-400',
  red: 'bg-red-500/10 text-red-600 dark:bg-red-500/20 dark:text-red-400',
};

export const latestOrders = [
  {
    id: '#12354781',
    product: 'Riverston Glass Chair',
    avatar: '👤',
    status: 'Delivered',
    statusColor: 'green',
    price: '$185',
    date: '5/12/2016',
  },
  {
    id: '#52140300',
    product: 'Shine Company Catalina',
    avatar: '👤',
    status: 'Delivered',
    statusColor: 'green',
    price: '$1,024',
    date: '5/12/2016',
  },
  {
    id: '#96254137',
    product: 'Trex Outdoor Furniture Cape',
    avatar: '👤',
    status: 'Cancel',
    statusColor: 'red',
    price: '$657',
    date: '5/12/2016',
  },
  {
    id: '#12385474',
    product: 'Oasis Bathroom Teak Corner',
    avatar: '👤',
    status: 'Shipped',
    statusColor: 'yellow',
    price: '$8451',
    date: '5/12/2016',
  },
  {
    id: '#85214796',
    product: 'BeoPlay Speaker',
    avatar: '👤',
    status: 'Delivered',
    statusColor: 'green',
    price: '$584',
    date: '5/12/2016',
  },
  {
    id: '#12354781',
    product: 'Riverston Glass Chair',
    avatar: '👤',
    status: 'Delivered',
    statusColor: 'green',
    price: '$185',
    date: '5/12/2016',
  },
];

export const inboxMessages = [
  {
    id: 1,
    name: 'Misty',
    message: "Hey! there I'm available...",
    time: '13:40 PM',
    avatar: '/assets/images/inbox/avatar_1.jpg',
  },
  {
    id: 2,
    name: 'Melissa',
    message: "I've finished it! See you so...",
    time: '13:34 PM',
    avatar: '/assets/images/inbox/avatar_2.jpg',
  },
  {
    id: 3,
    name: 'Dwayne',
    message: 'This theme is awesome!',
    time: '13:17 PM',
    avatar: '/assets/images/inbox/avatar_3.jpg',
  },
  {
    id: 4,
    name: 'Martin',
    message: 'Nice to meet you',
    time: '12:20 PM',
    avatar: '/assets/images/inbox/avatar_4.jpg',
  },
  {
    id: 5,
    name: 'Vincent',
    message: "Hey! there I'm available...",
    time: '11:47 AM',
    avatar: '/assets/images/inbox/avatar_5.jpg',
  },
  {
    id: 6,
    name: 'Robert Chappa',
    message: "Hey! there I'm available...",
    time: '10:12 PM',
    avatar: '/assets/images/inbox/avatar_6.jpg',
  },
];

export const recentActivity = [
  { id: 1, action: 'Responded to need "Volunteer Activities"', date: 'JUN 25' },
  { id: 2, action: 'Added an interest "Volunteer Activities"', date: 'JUN 24' },
  { id: 3, action: 'Joined the group "Boardsmanship Forum"', date: 'JUN 23' },
  { id: 4, action: 'Responded to need "In-Kind Opportunity"', date: 'JUN 21' },
];

export const yearlySalesData = {
  value: 52345,
  chartData: [
    { month: '2005', value: 120 },
    { month: '2006', value: 180 },
    { month: '2007', value: 190 },
    { month: '2008', value: 220 },
    { month: '2009', value: 140 },
    { month: '2010', value: 160 },
    { month: '2011', value: 180 },
    { month: '2012', value: 210 },
    { month: '2013', value: 190 },
    { month: '2014', value: 240 },
    { month: '2015', value: 280 },
  ],
};

export const notifications = [
  {
    id: 1,
    icon: 'Package',
    borderColor: 'border-green-500',
    title: 'Your order is placed',
    description: 'If several languages coalesce the grammar',
    time: '3 min ago',
  },
  {
    id: 2,
    icon: 'Mail',
    borderColor: 'border-yellow-500',
    title: 'New Message received',
    description: 'You have 87 unread messages',
    time: '1 hour ago',
  },
  {
    id: 3,
    icon: 'Truck',
    borderColor: 'border-cyan-500',
    title: 'Your item is shipped',
    description: 'It is a long established fact that a reader will',
    time: '3 hours ago',
  },
];

export const profileMenuItems = [
  { icon: 'User', label: 'Profile', color: 'text-gray-400' },
  { icon: 'Wallet', label: 'My Wallet', color: 'text-gray-400' },
  { icon: 'Settings', label: 'Settings', color: 'text-gray-400', badge: true },
  { icon: 'Lock', label: 'Lock screen', color: 'text-gray-400' },
  { icon: 'LogOut', label: 'Logout', color: 'text-red-500' },
];

export const miniChartsData = [
  {
    label: 'Item Sold 1230',
    color: 'bg-cyan-400',
    data: [40, 30, 10, 35, 55, 85, 60, 15, 92, 38, 78, 89, 31],
  },
  {
    label: 'Balance $ 2,317',
    color: 'bg-purple-400',
    data: [40, 30, 10, 35, 55, 85, 60, 15, 92, 38, 78, 89, 31],
  },
];

export const sidebarMenuItems = [
  {
    section: 'MAIN',
    items: [
      {
        icon: 'Home',
        label: 'Dashboard',
        badge: { text: '2', color: 'bg-teal' },
        active: true,
      },
      { icon: 'Calendar', label: 'Calendar' },
      {
        icon: 'Mail',
        label: 'Email',
        arrow: true,
        submenu: [
          { label: 'Inbox' },
          { label: 'Read Email' },
          { label: 'Email Compose' },
        ],
      },
      {
        icon: 'MessageSquare',
        label: 'Chat',
        badge: { text: 'Hot', color: 'bg-danger' },
      },
      {
        icon: 'Trello',
        label: 'Kanban Board',
        badge: { text: 'New', color: 'bg-green-500' },
      },
    ],
  },
  {
    section: 'COMPONENTS',
    items: [
      {
        icon: 'LayoutGrid',
        label: 'UI Elements',
        arrow: true,
        submenu: [
          { label: 'Alerts' },
          { label: 'Buttons' },
          { label: 'Badge' },
          { label: 'Cards' },
        ],
      },
      {
        icon: 'ClipboardList',
        label: 'Forms',
        arrow: true,
        submenu: [
          { label: 'Form Elements' },
          { label: 'Form Validation' },
          { label: 'Form Advanced' },
        ],
      },
      {
        icon: 'LineChart',
        label: 'Charts',
        arrow: true,
        submenu: [{ label: 'Apex charts' }, { label: 'Chartjs Chart' }],
      },
      {
        icon: 'Table',
        label: 'Tables',
        arrow: true,
        submenu: [{ label: 'Basic Tables' }, { label: 'Data Tables' }],
      },
      {
        icon: 'Circle',
        label: 'Icons',
        arrow: true,
        submenu: [{ label: 'Material Design' }, { label: 'Font Awesome' }],
      },
      {
        icon: 'MapPin',
        label: 'Maps',
        badge: { text: '2', color: 'bg-danger' },
      },
    ],
  },
  {
    section: 'EXTRAS',
    items: [
      {
        icon: 'Lock',
        label: 'Authentication',
        arrow: true,
        submenu: [{ label: 'Login' }, { label: 'Register' }],
      },
      {
        icon: 'FilePage',
        label: 'Extra Pages',
        arrow: true,
        submenu: [{ label: 'Timeline' }, { label: 'Invoice' }],
      },
      {
        icon: 'Share2',
        label: 'Multi Level',
        arrow: true,
        submenu: [{ label: 'Level 1.1' }, { label: 'Level 1.2' }],
      },
    ],
  },
];
