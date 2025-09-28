import React, { useState } from 'react';
import { RiMailLine, RiPhoneLine, RiMapPinLine, RiGlobalLine, RiDownload2Line, RiLinkedinBoxFill, RiMessage3Line, RiAddLine, RiUserLine } from 'react-icons/ri';
import { colleges } from '../../data/colleges';

// --- Reusable Sub-Components ---

const ProfileHeader = ({ college }) => (
  <div className="flex items-start gap-6 mb-6">
    <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center">
      <span className="text-2xl font-bold text-blue-600">AC</span>
    </div>
    <div className="flex-grow">
      <h1 className="text-2xl font-bold flex items-center">
        {college.name}
        <span className="text-xs font-medium ml-3 px-2.5 py-0.5 rounded-full bg-green-100 text-green-800">
          Active
        </span>
      </h1>
      <div className="text-sm text-gray-500 mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
        <span>ID: {college.id}</span>
        <span className="hidden sm:inline">•</span>
        <span>Joined: {college.joined}</span>
        <span className="hidden sm:inline">•</span>
        <span>{college.type}</span>
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-2 text-sm text-gray-600">
        <span className="flex items-center gap-1.5"><RiMapPinLine /> {college.location}</span>
        <span className="flex items-center gap-1.5"><RiMailLine /> {college.email}</span>
        <span className="flex items-center gap-1.5"><RiPhoneLine /> {college.phone}</span>
      </div>
    </div>
    <div className="flex gap-2">
      <button className="btn-secondary">Add Contact</button>
      <button className="btn-primary">Send Message</button>
    </div>
  </div>
);

const InfoSection = ({ title, children, gridCols = 2 }) => (
  <div className="content-card">
    <h3 className="text-lg font-semibold mb-4">{title}</h3>
    <div className={`grid grid-cols-1 md:grid-cols-${gridCols} gap-x-6 gap-y-4`}>
      {children}
    </div>
  </div>
);

const InfoItem = ({ label, value, icon: Icon }) => (
  <div>
    {Icon && <Icon className="text-gray-400 mb-1" />}
    <p className="text-sm text-gray-500">{label}</p>
    <p className="font-medium">{value || 'N/A'}</p>
  </div>
);

const KeyContactCard = ({ contact }) => (
  <div className="border rounded-lg p-4">
    <div className="flex items-start gap-3">
      <img src={`https://i.pravatar.cc/40?u=${contact.id}`} alt={contact.name} className="w-10 h-10 rounded-full" />
      <div className="flex-grow">
        <h4 className="font-semibold text-sm">{contact.name}</h4>
        <p className="text-xs text-gray-500">{contact.role}</p>
        <p className="text-xs text-gray-600 mt-1">{contact.email}</p>
        <p className="text-xs text-gray-600">{contact.phone}</p>
      </div>
      <div className="flex items-center gap-1 text-green-500">
        <RiMessage3Line className="text-sm" />
        <span className="text-xs">Active</span>
      </div>
    </div>
  </div>
);

const StatCard = ({ title, value, icon: Icon }) => (
  <div className="text-center p-4 border rounded-lg bg-white">
    {Icon && <Icon className="text-3xl text-blue-600 mx-auto mb-2" />}
    <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
    <p className="text-sm text-gray-500">{title}</p>
  </div>
);

const DocumentsSection = ({ documents }) => (
  <InfoSection title="Documents" gridCols={1}>
    {documents?.map((doc, idx) => (
      <div key={idx} className="flex items-center justify-between p-3 border rounded-lg">
        <div>
          <p className="font-medium">{doc}</p>
          <p className="text-xs text-gray-500">2.4 MB • Jan 15, 2025</p>
        </div>
        <button className="p-2 rounded-md hover:bg-gray-100">
          <RiDownload2Line />
        </button>
      </div>
    )) || <p className="text-gray-500">No documents available.</p>}
  </InfoSection>
);

const LinkedInProfiles = ({ linkedin, onAdd }) => (
  <div className="border rounded-lg p-4">
    <div className="flex justify-between items-center mb-3">
      <h3 className="text-lg font-semibold">LinkedIn Profiles</h3>
      <button onClick={onAdd} className="flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm">
        <RiAddLine /> Add
      </button>
    </div>
    {linkedin ? (
      <a href={linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-blue-600 hover:underline">
        <RiLinkedinBoxFill className="text-lg" />
        View Profile
      </a>
    ) : (
      <p className="text-gray-500 text-sm">No LinkedIn profile added.</p>
    )}
  </div>
);

// --- Main College Profile Page Component ---

const CollegeProfilePage = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('College Information');
  const college = colleges[0]; // Use first college as demo

  // Hardcoded key contacts (since not in data)
  const keyContacts = [
    { id: 1, name: 'Key Contacts', role: 'Dean of Admissions', email: 'dean@abcollege.edu', phone: '+1-555-0101' },
    { id: 2, name: 'John Doe', role: 'Placement Officer', email: 'placement@abcollege.edu', phone: '+1-555-0102' },
    { id: 3, name: 'Jane Smith', role: 'Academic Head', email: 'head@abcollege.edu', phone: '+1-555-0103' }
  ];

  const handleAddProfile = () => {
    // Placeholder for adding LinkedIn profile
    alert('Add LinkedIn profile functionality');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm">
        <button onClick={onBack} className="btn-secondary py-1 px-2">&larr; Back</button>
        <span className="text-gray-500">Colleges /</span>
        <span className="text-gray-800 font-medium">{college.id}</span>
      </div>

      <div className="content-card">
        <ProfileHeader college={college} />
        <div className="border-t">
          {['College Information', 'Activity Log', 'Attachments', 'Job Applications', 'Support Requests'].map(tab => (
            <button
              key={tab}
              className={`profile-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'College Information' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* College Information */}
            <InfoSection title="College Information" gridCols={2}>
              <InfoItem label="College Name" value={college.name} icon={RiUserLine} />
              <InfoItem label="Phone" value={college.phone} icon={RiPhoneLine} />
              <InfoItem label="Message" value={college.about} gridCols={1} icon={RiMessage3Line} />
              <InfoItem label="Address" value={college.location} icon={RiMapPinLine} />
              <InfoItem label="Language" value={college.language} icon={RiGlobalLine} />
              <InfoItem label="Internal Note" value="N/A" />
            </InfoSection>

            {/* Key Contacts */}
            <InfoSection title="Key Contacts" gridCols={1}>
              {keyContacts.map(contact => (
                <KeyContactCard key={contact.id} contact={contact} />
              ))}
            </InfoSection>

            {/* Placement & Recruitment Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <StatCard title="Total Students" value={college.students} icon={RiUserLine} />
              <StatCard title="Faculty" value={college.faculty} icon={RiUserLine} />
              <StatCard title="Founded Year" value={college.foundedYear} icon={RiGlobalLine} />
            </div>

            {/* Program & Recruitment Details */}
            <InfoSection title="Program & Recruitment Details" gridCols={1}>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border-b p-3 text-left">Program</th>
                      <th className="border-b p-3 text-left">Branch</th>
                      <th className="border-b p-3 text-left">Applications</th>
                    </tr>
                  </thead>
                  <tbody>
                    {college.programs?.map((prog, idx) => (
                      <tr key={idx} className="border-b">
                        <td className="p-3">{prog.name}</td>
                        <td className="p-3">Computer Science</td>
                        <td className="p-3">{prog.students}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </InfoSection>
          </div>

          <div className="flex flex-col gap-6">
            {/* Message to College */}
            <div className="content-card">
              <h3 className="text-lg font-semibold mb-4">Message to College</h3>
              <textarea
                placeholder="Type your reply..."
                className="w-full border rounded-md p-2"
                rows={4}
              ></textarea>
              <button className="btn-primary w-full mt-2">Send Message</button>
            </div>

            {/* College Details */}
            <DocumentsSection documents={college.documents} />
            <LinkedInProfiles linkedin={college.socialProfiles?.linkedin} onAdd={handleAddProfile} />

            {/* Activity Timeline */}
            <div className="content-card">
              <h3 className="text-lg font-semibold mb-4">Activity Timeline</h3>
              <p className="text-gray-500 text-sm">No recent activity.</p>
            </div>
          </div>
        </div>
      )}

      {/* Placeholder for other tabs */}
      {activeTab !== 'College Information' && (
        <div className="content-card">
          <h3 className="text-lg font-semibold mb-4">{activeTab}</h3>
          <p className="text-gray-500">Content for {activeTab} will be implemented later.</p>
        </div>
      )}
    </div>
  );
};

export default CollegeProfilePage;
