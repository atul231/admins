import React, { useState } from 'react';
import { RiMailLine, RiPhoneLine, RiMapPinLine, RiGlobalLine, RiDownload2Line, RiLinkedinBoxFill, RiGithubFill, RiMessage3Line, RiAddLine, RiUserLine } from 'react-icons/ri';
import { FaStar } from 'react-icons/fa';
import { colleges } from '../../data/colleges';

// --- Reusable Sub-Components for the Profile Page ---

const ProfileHeader = ({ user, college }) => (
  <div className="flex items-start gap-6 mb-6">
    {college ? (
      <>
        <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center">
          <span className="text-2xl font-bold text-blue-600">{college.name.split(' ').map(n => n[0]).join('')}</span>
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
      </>
    ) : (
      <>
        <img src={`https://i.pravatar.cc/80?u=${user.id}`} alt={user.name} className="w-20 h-20 rounded-full bg-gray-200" />
        <div className="flex-grow">
          <h1 className="text-2xl font-bold flex items-center">
            {user.name}
            <span className={`text-xs font-medium ml-3 px-2.5 py-0.5 rounded-full ${user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
              {user.status}
            </span>
          </h1>
          <div className="text-sm text-gray-500 mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>ID: {user.id}</span>
            <span className="hidden sm:inline">•</span>
            <span>Joined: {user.joined}</span>
            <span className="hidden sm:inline">•</span>
            <span>{user.institution || user.type}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-2 text-sm text-gray-600">
            <span className="flex items-center gap-1.5"><RiMapPinLine/> {user.location}</span>
            <span className="flex items-center gap-1.5"><RiMailLine/> {user.email}</span>
            <span className="flex items-center gap-1.5"><RiPhoneLine/> {user.phone}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary">Reset Password</button>
          <button className="btn-secondary">Suspend Account</button>
          <button className="btn-primary">Send Message</button>
        </div>
      </>
    )}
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

const InfoItem = ({ label, value }) => (
    <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="font-medium">{value || 'N/A'}</p>
    </div>
);

// --- Dynamically Rendered Sections ---

const EducationalBackground = ({ user }) => (
    <InfoSection title="Educational Background">
        <InfoItem label="Institution Name" value={user.institution} />
        <InfoItem label="Degree" value={user.degree} />
        <InfoItem label="Year of Graduation" value={user.graduationYear} />
        <InfoItem label="CGPA" value={user.cgpa} />
        <InfoItem label="Field of Study" value={user.fieldOfStudy} />
    </InfoSection>
);

const CareerGoals = ({ user }) => (
    <InfoSection title="Career Goals">
        <InfoItem label="Interested Industry Type" value="IT Industry" />
        <InfoItem label="Interested Job Roles" value={user.interestedRoles} />
        <InfoItem label="Employment Type" value={user.employmentType} />
        {user.type === 'Professional' ? (
            <InfoItem label="Current Salary" value={user.currentSalary} />
        ) : (
            <InfoItem label="Expected Salary" value={user.expectedSalary} />
        )}
         <div className="md:col-span-2">
            <p className="text-sm text-gray-500">Preferred Job Locations</p>
            <p className="font-medium">Bangalore, Delhi, Gurgaon, Hyderabad, Pune, Noida, Mumbai</p>
        </div>
        <div className="md:col-span-2">
            <p className="text-sm text-gray-500 mb-2">Skills</p>
            <div className="flex flex-wrap gap-2">
                {user.skills?.map(skill => (
                    <span key={skill} className="skill-tag">{skill}</span>
                ))}
            </div>
        </div>
    </InfoSection>
);

const WorkExperience = ({ user }) => (
    <InfoSection title="Work Experience" gridCols={1}>
        {user.experiences?.map((exp, idx) => (
            <div key={idx} className={`pt-4 ${idx > 0 ? 'border-t' : ''}`}>
                <div className="flex justify-between items-center">
                    <h4 className="font-semibold">{exp.title}</h4>
                    <p className="text-sm text-gray-500">{exp.period}</p>
                </div>
                <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
                    {exp.bullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
            </div>
        ))}
    </InfoSection>
);

const CompanyInformation = ({ user }) => (
    <InfoSection title="Company Information">
        <InfoItem label="Company Name" value={user.name} />
        <InfoItem label="Company Type" value="MNC" />
        <InfoItem label="Industry" value="Technology" />
        <InfoItem label="Number of Employees" value="1000-5000" />
        <InfoItem label="Established Year" value="2014" />
        <InfoItem label="Headquarters" value={user.location} />
    </InfoSection>
);

const Documents = ({ user }) => (
    <InfoSection title="Documents" gridCols={1}>
        {user.documents?.map((doc, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                    <p className="font-medium">{doc}</p>
                    <p className="text-xs text-gray-500">2.4 MB • Jan 15, 2025</p>
                </div>
                <button className="p-2 rounded-md hover:bg-gray-100">
                    <RiDownload2Line/>
                </button>
            </div>
        ))}
    </InfoSection>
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

const ProgramTable = ({ programs }) => (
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
        {programs?.map((prog, idx) => (
          <tr key={idx} className="border-b">
            <td className="p-3">{prog.name}</td>
            <td className="p-3">Computer Science</td>
            <td className="p-3">{prog.students}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const LinkedInProfiles = ({ linkedin, onAdd }) => (
  <div className="content-card">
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

// --- Main Profile Page Component ---

const UserProfilePage = ({ user, onBack }) => {
  const [activeTab, setActiveTab] = useState('Profile Information');
  const userType = user.type; // Student, Fresher, Professional, Company, College
  let college = null;
  if (userType === 'College') {
    college = colleges.find(c => c.id === user.id) || colleges[0];
  }

  const keyContacts = [
    { id: 1, name: 'Key Contacts', role: 'Dean of Admissions', email: 'dean@abcollege.edu', phone: '+1-555-0101' },
    { id: 2, name: 'John Doe', role: 'Placement Officer', email: 'placement@abcollege.edu', phone: '+1-555-0102' },
    { id: 3, name: 'Jane Smith', role: 'Academic Head', email: 'head@abcollege.edu', phone: '+1-555-0103' }
  ];

  const handleAddProfile = () => {
    alert('Add LinkedIn profile functionality');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm">
        <button onClick={onBack} className="btn-secondary py-1 px-2">&larr; Back</button>
        <span className="text-gray-500">Users /</span>
        {userType === 'College' ? (
          <>
            <span className="text-gray-500">College /</span>
            <span className="text-gray-800 font-medium">{college.name}</span>
          </>
        ) : (
          <>
            <span className="text-gray-500">{user.type} /</span>
            <span className="text-gray-800 font-medium">{user.id}</span>
          </>
        )}
      </div>

      <div className="content-card">
        <ProfileHeader user={user} college={college} />
        <div className="border-t">
          {userType === 'College' ? (
            ['College Information', 'Activity Log', 'Attachments', 'Job Applications', 'Support Requests'].map(tab => (
              <button key={tab} className={`profile-tab ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
                {tab}
              </button>
            ))
          ) : (
            ['Profile Information', 'Activity Log', 'Attachments', 'Job Applications', 'Support Requests'].map(tab => (
              <button key={tab} className={`profile-tab ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
                {tab}
              </button>
            ))
          )}
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          {userType === 'College' && activeTab === 'College Information' ? (
            <>
              <InfoSection title="College Information" gridCols={2}>
                <InfoItem label="College Name" value={college.name} />
                <InfoItem label="Phone" value={college.phone} />
                <div className="md:col-span-2">
                  <p className="text-sm text-gray-500">Message</p>
                  <p className="font-medium">{college.about}</p>
                </div>
                <InfoItem label="Address" value={college.location} />
                <InfoItem label="Language" value={college.language} />
                <InfoItem label="Internal Note" value="N/A" />
              </InfoSection>

              <InfoSection title="Key Contacts" gridCols={1}>
                {keyContacts.map(contact => (
                  <KeyContactCard key={contact.id} contact={contact} />
                ))}
              </InfoSection>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <StatCard title="Total Students" value={college.students} icon={RiUserLine} />
                <StatCard title="Faculty" value={college.faculty} icon={RiUserLine} />
                <StatCard title="Founded Year" value={college.foundedYear} icon={RiGlobalLine} />
              </div>

              <InfoSection title="Program & Recruitment Details" gridCols={1}>
                <ProgramTable programs={college.programs} />
              </InfoSection>
            </>
          ) : activeTab !== 'Profile Information' ? (
            <div className="content-card">
              <h3 className="text-lg font-semibold mb-4">{activeTab}</h3>
              <p className="text-gray-500">Content for {activeTab} will be implemented later.</p>
            </div>
          ) : (
            <React.Fragment>
              {/* Dynamically render sections based on user type */}
              {(userType === 'Student' || userType === 'Fresher' || userType === 'Professional') && (
                <>
                  <InfoSection title="About" gridCols={1}>{user.about}</InfoSection>
                  <EducationalBackground user={user}/>
                  <CareerGoals user={user}/>
                </>
              )}

              {(userType === 'Fresher' || userType === 'Professional') && <WorkExperience user={user} />}
              
              {userType === 'Company' && (
                <>
                  <InfoSection title="About Company" gridCols={1}>{user.about}</InfoSection>
                  <CompanyInformation user={user} />
                </>
              )}

              <Documents user={user} />
            </React.Fragment>
          )}
        </div>

        <div className="flex flex-col gap-6">
          <div className="content-card">
            <h3 className="text-lg font-semibold mb-4">{userType === 'College' ? 'Message to College' : 'Message to User'}</h3>
            <textarea placeholder="Type your reply..." className="w-full border rounded-md p-2"></textarea>
            <button className="btn-primary w-full mt-2">Send Message</button>
          </div>
          {userType === 'College' && <LinkedInProfiles linkedin={college.socialProfiles?.linkedin} onAdd={handleAddProfile} />}
          {userType === 'College' && <Documents user={college} />}
          <div className="content-card">
            <h3 className="text-lg font-semibold mb-4">Activity Timeline</h3>
            {/* Timeline content goes here */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;