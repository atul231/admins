import React, { useState } from 'react';
import { requestsData, requestTabs } from '../../data/requests.js';
import { MagnifyingGlassIcon, AdjustmentsHorizontalIcon, ChevronDownIcon, CalendarIcon, TagIcon } from '@heroicons/react/24/outline';

// A reusable component for filter buttons
const FilterButton = ({ icon, children }) => (
  <button className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
    {icon && React.createElement(icon, { className: "h-5 w-5 text-gray-500" })}
    <span>{children}</span>
    <ChevronDownIcon className="h-4 w-4 text-gray-500" />
  </button>
);

const RequestsPage = () => {
  const [activeTab, setActiveTab] = useState('All Requests');

  const statusColors = {
    New: 'bg-green-100 text-green-800',
    'In Progress': 'bg-yellow-100 text-yellow-800',
    'Awaiting Info': 'bg-blue-100 text-blue-800',
    Resolved: 'bg-purple-100 text-purple-800',
    Closed: 'bg-red-100 text-red-800',
  };

  const priorityColors = {
    High: 'bg-red-100 text-red-800',
    Medium: 'bg-orange-100 text-orange-800',
    Low: 'bg-green-100 text-green-800',
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div>
       <h1 className="text-2xl font-semibold text-gray-800 bg-red-500">Service Requests / Unified Inbox</h1>
        <p className="mt-1 text-sm text-gray-500">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      </div>

      {/* Tabs */}
      <div className="mt-6 border-b border-gray-200">
        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
          {requestTabs.map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm flex items-center
                ${activeTab === tab.name
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
            >
              <tab.icon className="w-5 h-5 mr-2" />
              {tab.name} ({tab.count})
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content Area: Filters + Table + Pagination */}
      <div className="mt-4 bg-white rounded-lg shadow-sm p-5">
        
        {/* Filters Section */}
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-3 md:space-y-0">
            {/* Search and Filter */}
            <div className="flex items-center space-x-3">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search"
                  className="w-full md:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                <AdjustmentsHorizontalIcon className="h-5 w-5 text-gray-500" />
                <span>Filters</span>
              </button>
            </div>
            {/* Filter Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <FilterButton>Status</FilterButton>
              <FilterButton>Type</FilterButton>
              <FilterButton>Assigned To</FilterButton>
              <FilterButton>Priority</FilterButton>
              <FilterButton icon={CalendarIcon}>Date Range</FilterButton>
            </div>
          </div>
          <div>
            <button className="flex items-center space-x-2 px-3 py-1 text-sm text-gray-600 bg-gray-100 rounded-md border border-gray-200 hover:bg-gray-200">
              <TagIcon className="h-4 w-4" />
              <span>Tag</span>
              <span className="font-bold text-gray-400">&times;</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Request ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Source</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Requested by</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned To</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {requestsData.map((request) => (
                <tr key={request.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">{request.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    <div className="flex items-center">
                      <request.source.icon className="h-5 w-5 mr-2 text-gray-500" />
                      {request.source.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{request.type}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{request.requestedBy}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 text-xs font-semibold leading-5 rounded-md ${statusColors[request.status]}`}>
                      {request.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 text-xs font-semibold leading-5 rounded-md ${priorityColors[request.priority]}`}>
                      {request.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{request.assignedTo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-4">
          <button className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
            &larr; Prev
          </button>
          <div className="flex items-center space-x-2">
            {[1, 2, 3, 4].map((page) => (
              <button
                key={page}
                className={`px-4 py-2 text-sm font-medium rounded-md ${page === 1 ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                {page}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default RequestsPage;