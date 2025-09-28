import React, { useState } from 'react';
import Icon from '../common/Icon';

const UserProfilePage = ({ user, onBack }) => {
  const [activeTab, setActiveTab] = useState('Profile Information');
  const [messageText, setMessageText] = useState('');
  const [internalNote, setInternalNote] = useState('');

  const handleSendMessage = () => {
    if (messageText.trim()) {
      console.log('Sending message:', messageText);
      setMessageText('');
      // Add your message sending logic here
    }
  };

  const handleAddNote = () => {
    if (internalNote.trim()) {
      console.log('Adding internal note:', internalNote);
      setInternalNote('');
      // Add your note saving logic here
    }
  };

  const isFresher = user.type === 'Fresher';
  const isProfessional = user.type === 'Professional';
  const isFresherOrProfessional = isFresher || isProfessional;
  const isCompany = user.type === 'Company';
  const isCollege = user.type === 'College';

  return (
    <>
      {/* Breadcrumb */}
      <div className="content-card" style={{marginBottom:'1rem', border:'1px solid #e5e7eb', display:'flex', alignItems:'center', gap:'0.75rem'}}>
        <button onClick={onBack} style={{background:'white', border:'1px solid #e5e7eb', borderRadius:'0.5rem', padding:'0.35rem 0.6rem', cursor:'pointer'}}>&larr; Back</button>
        <span style={{color:'#6b7280'}}>Users</span>
        <span style={{color:'#d1d5db'}}>&gt;</span>
        <span style={{color:'#6b7280'}}>{user.type}s</span>
        <span style={{color:'#d1d5db'}}>&gt;</span>
        <span style={{color:'#6b7280'}}>User ID : {user.id}</span>
      </div>

      {/* Profile Header */}
      <div className="content-card" style={{border:'1px solid #e5e7eb'}}>
        <div className="profile-header" style={{display:'flex', alignItems:'center', gap:'1rem', marginBottom:'1.5rem'}}>
          <div className="profile-header-avatar" style={{width:'80px', height:'80px', borderRadius:'50%', backgroundColor:'#f3f4f6', backgroundImage: user.avatar ? `url(${user.avatar})` : 'none', backgroundSize:'cover'}}></div>
          <div className="profile-header-info" style={{flex:1}}>
            <h1 style={{margin:'0 0 0.5rem 0', fontSize:'1.5rem', fontWeight:'600'}}>
              {user.name} 
              <span style={{backgroundColor: '#dcfce7', color: '#166534', fontSize: '0.75rem', padding: '0.25rem 0.5rem', borderRadius: '9999px', fontWeight: '500', marginLeft:'0.5rem'}}>{user.status}</span>
            </h1>
            <p style={{margin:0, color:'#6b7280', fontSize:'0.9rem'}}>
              User ID: {user.id} • Joined {user.joined}
            </p>
            {isFresherOrProfessional ? (
              <p style={{margin:'0.25rem 0 0 0', color:'#6b7280', fontSize:'0.9rem'}}>
                {user.degree || 'B.A. Computer Science'} | {user.institution || 'NYU'} • {user.graduationYear || '2024'}
              </p>
            ) : isCompany ? (
              <p style={{margin:'0.25rem 0 0 0', color:'#6b7280', fontSize:'0.9rem'}}>
                {user.interestedIndustry || 'IT Services'}
              </p>
            ) : isCollege ? (
              <p style={{margin:'0.25rem 0 0 0', color:'#6b7280', fontSize:'0.9rem'}}>
                Educational Programs in {user.fieldOfStudy || 'Computer Science'}
              </p>
            ) : null}
            <div style={{marginTop:'0.5rem', display:'flex', alignItems:'center', gap:'1rem', fontSize:'0.9rem', flexWrap: 'wrap'}}>
              <span style={{display:'flex', alignItems:'center', gap:'0.25rem'}}>
                <Icon d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                {user.location || 'New York, NY'}
              </span>
              <span style={{display:'flex', alignItems:'center', gap:'0.25rem'}}>
                <Icon d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/>
                {user.email}
              </span>
              <span style={{display:'flex', alignItems:'center', gap:'0.25rem'}}>
                <Icon d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                {user.phone}
              </span>
            </div>
          </div>
          <div className="profile-header-actions" style={{display:'flex', gap:'0.5rem'}}>
            <button style={{padding:'0.5rem 1rem', border:'1px solid #d1d5db', borderRadius:'0.5rem', background:'white', cursor:'pointer'}}>🔒 Reset Password</button>
            <button style={{padding:'0.5rem 1rem', border:'1px solid #d1d5db', borderRadius:'0.5rem', background:'white', cursor:'pointer'}}>⏸️ Suspend Account</button>
            <button style={{padding:'0.5rem 1rem', border:'none', borderRadius:'0.5rem', background:'#1f2937', color:'white', cursor:'pointer'}}>💬 Send Message</button>
          </div>
        </div>

        {/* Tabs */}
        <div className="profile-tabs" style={{borderTop:'1px solid #e5e7eb', paddingTop:'1rem'}}>
          {['Profile Information', 'Activity Log', 'Attachments', 'Job Applications', 'Support Requests'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding:'0.5rem 1rem', 
                border:'none', 
                background: activeTab === tab ? '#1f2937' : 'transparent',
                color: activeTab === tab ? 'white' : '#6b7280',
                borderRadius:'0.5rem',
                cursor:'pointer',
                marginRight:'0.5rem'
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Profile Content */}
      {activeTab === 'Profile Information' && (
        <div className="profile-grid" style={{display:'grid', gridTemplateColumns:'2fr 1fr', gap:'1.5rem', marginTop:'1.5rem'}}>
          {/* Left Column */}
          <div style={{display:'flex', flexDirection:'column', gap:'1.5rem'}}>
            {/* About Section */}
            <div className="content-card" style={{border:'1px solid #e5e7eb', padding:'1.5rem'}}>
              <h3 style={{margin:'0 0 1rem 0', fontSize:'1.1rem', fontWeight:'600'}}>About</h3>
              <p style={{margin:0, color:'#4b5563', fontSize:'0.9rem', lineHeight:1.6}}>
                {user.about || "Passionate UI/UX designer with a focus on creating intuitive and engaging digital experiences. Currently pursuing my final year at California College of the Arts, specializing in Interaction Design. Looking to combine my academic knowledge with real-world experience in a dynamic tech environment."}
              </p>
            </div>

            {!isCompany ? (
              <>
                {/* Personal Information */}
                <div className="content-card" style={{border:'1px solid #e5e7eb', padding:'1.5rem'}}>
                  <h3 style={{margin:'0 0 1rem 0', fontSize:'1.1rem', fontWeight:'600'}}>Personal Information</h3>
                  <div className="info-grid" style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem'}}>
                    <div className="info-item" style={{display:'flex', alignItems:'center', gap:'0.5rem'}}>
                      <Icon d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                      <div><span style={{color:'#6b7280', fontSize:'0.85rem'}}>Full Name</span><br/><strong>{user.name}</strong></div>
                    </div>
                    <div className="info-item" style={{display:'flex', alignItems:'center', gap:'0.5rem'}}>
                      <Icon d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/>
                      <div><span style={{color:'#6b7280', fontSize:'0.85rem'}}>Email</span><br/><strong>{user.email}</strong></div>
                    </div>
                    <div className="info-item" style={{display:'flex', alignItems:'center', gap:'0.5rem'}}>
                      <Icon d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                      <div><span style={{color:'#6b7280', fontSize:'0.85rem'}}>Phone</span><br/><strong>{user.phone}</strong></div>
                    </div>
                    <div className="info-item" style={{display:'flex', alignItems:'center', gap:'0.5rem'}}>
                      <Icon d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                      <div><span style={{color:'#6b7280', fontSize:'0.85rem'}}>Location</span><br/><strong>{user.location || 'San Francisco, CA'}</strong></div>
                    </div>
                    <div className="info-item" style={{display:'flex', alignItems:'center', gap:'0.5rem', gridColumn:'1 / -1'}}>
                      <Icon d="M10.5 21l5.25-11.625M21 21l-5.25-11.625M3.75 14.25l4.5-4.5M3.75 9.75l4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      <div><span style={{color:'#6b7280', fontSize:'0.85rem'}}>Language</span><br/><strong>{user.language || 'English (US)'}</strong></div>
                    </div>
                  </div>
                </div>

                {/* Educational Background */}
                <div className="content-card" style={{border:'1px solid #e5e7eb', padding:'1.5rem'}}>
                  <h3 style={{margin:'0 0 1rem 0', fontSize:'1.1rem', fontWeight:'600'}}>Educational Background</h3>
                  <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem'}}>
                    <div>
                      <span style={{color:'#6b7280', fontSize:'0.85rem'}}>Institution Name</span><br/>
                      <strong>{user.institution || 'ABC Engineering College'}</strong>
                    </div>
                    <div>
                      <span style={{color:'#6b7280', fontSize:'0.85rem'}}>Degree</span><br/>
                      <strong>{user.degree || 'B. Des'}</strong>
                    </div>
                    <div>
                      <span style={{color:'#6b7280', fontSize:'0.85rem'}}>Current Semester</span><br/>
                      <strong>{user.semester || '8th Semester'}</strong>
                    </div>
                    <div>
                      <span style={{color:'#6b7280', fontSize:'0.85rem'}}>Current CGPA</span><br/>
                      <strong>{user.cgpa || '8.57'}</strong>
                    </div>
                    <div style={{gridColumn:'1 / -1'}}>
                      <span style={{color:'#6b7280', fontSize:'0.85rem'}}>Field of Study</span><br/>
                      <strong>{user.fieldOfStudy || 'UX/UI Designer'}</strong>
                    </div>
                  </div>
                </div>

                {/* Career Goals */}
                <div className="content-card" style={{border:'1px solid #e5e7eb', padding:'1.5rem'}}>
                  <h3 style={{margin:'0 0 1rem 0', fontSize:'1.1rem', fontWeight:'600'}}>Career Goals</h3>
                  <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem'}}>
                    <div>
                      <span style={{color:'#6b7280', fontSize:'0.85rem'}}>Interested Industry Type</span><br/>
                      <strong>{user.interestedIndustry || 'IT Industry'}</strong>
                    </div>
                    <div>
                      <span style={{color:'#6b7280', fontSize:'0.85rem'}}>Interested Job Roles</span><br/>
                      <strong>{user.interestedRoles || 'Product Designer, UI/UX Designer'}</strong>
                    </div>
                    <div>
                      <span style={{color:'#6b7280', fontSize:'0.85rem'}}>Looking For</span><br/>
                      <strong>{user.lookingFor || 'Internship'}</strong>
                    </div>
                    <div>
                      <span style={{color:'#6b7280', fontSize:'0.85rem'}}>Employment Type</span><br/>
                      <strong>{user.employmentType || 'Full-Time'}</strong>
                    </div>
                    {isFresherOrProfessional && (
                      <div>
                        <span style={{color:'#6b7280', fontSize:'0.85rem'}}>{isFresher ? 'Expected Salary' : 'Current Salary'}</span><br/>
                        <strong>{isFresher ? (user.expectedSalary || 'N/A') : (user.currentSalary || 'N/A')}</strong>
                      </div>
                    )}
                    <div style={{gridColumn:'1 / -1'}}>
                      <span style={{color:'#6b7280', fontSize:'0.85rem'}}>Preferred Job Locations</span><br/>
                      <strong>{user.preferredLocations || 'Bangalore, Delhi, Gurgaon, Hyderabad, Pune, Noida, Mumbai'}</strong>
                    </div>
                    <div style={{gridColumn:'1 / -1'}}>
                      <span style={{color:'#6b7280', fontSize:'0.85rem'}}>Skills</span><br/>
                      <div style={{display:'flex', flexWrap:'wrap', gap:'0.5rem', marginTop:'0.5rem'}}>
                        {(user.skills || ['Figma', 'Adobe XD', 'HTML/CSS', 'Design Systems', 'Prototyping', 'User Research']).map((skill, i) => (
                          <span key={i} style={{backgroundColor:'#f3f4f6', color:'#374151', padding:'0.25rem 0.75rem', borderRadius:'9999px', fontSize:'0.8rem'}}>{skill}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {isFresherOrProfessional && user.experiences && (
                  <div className="content-card" style={{border:'1px solid #e5e7eb', padding:'1.5rem'}}>
                    <h3 style={{margin:'0 0 1rem 0', fontSize:'1.1rem', fontWeight:'600'}}>Work Experience</h3>
                    {user.experiences.map((exp, index) => (
                      <div key={index} style={{marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: index < user.experiences.length - 1 ? '1px solid #e5e7eb' : 'none'}}>
                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem'}}>
                          <h4 style={{margin: 0, fontWeight: '600', fontSize: '1rem'}}>{exp.title}</h4>
                          <p style={{margin: 0, color: '#6b7280', fontSize: '0.85rem'}}>{exp.period}</p>
                        </div>
                        <ul style={{margin: 0, paddingLeft: '1.5rem', color: '#4b5563', lineHeight: 1.6}}>
                          {exp.bullets.map((bullet, bIndex) => (
                            <li key={bIndex} style={{marginBottom: '0.25rem'}}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <>
                {/* Company Information */}
                <div className="content-card" style={{border:'1px solid #e5e7eb', padding:'1.5rem'}}>
                  <h3 style={{margin:'0 0 1rem 0', fontSize:'1.1rem', fontWeight:'600'}}>Company Information</h3>
                  <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem'}}>
                    <div>
                      <span style={{color:'#6b7280', fontSize:'0.85rem'}}>Company Name</span><br/>
                      <strong>{user.name}</strong>
                    </div>
                    <div>
                      <span style={{color:'#6b7280', fontSize:'0.85rem'}}>Industry Type</span><br/>
                      <strong>{user.interestedIndustry || 'IT Services'}</strong>
                    </div>
                    <div>
                      <span style={{color:'#6b7280', fontSize:'0.85rem'}}>Location</span><br/>
                      <strong>{user.location}</strong>
                    </div>
                    <div>
                      <span style={{color:'#6b7280', fontSize:'0.85rem'}}>Contact Person</span><br/>
                      <strong>{user.contactPerson || 'HR Manager'}</strong>
                    </div>
                    <div>
                      <span style={{color:'#6b7280', fontSize:'0.85rem'}}>Phone</span><br/>
                      <strong>{user.phone}</strong>
                    </div>
                    <div>
                      <span style={{color:'#6b7280', fontSize:'0.85rem'}}>Email</span><br/>
                      <strong>{user.email}</strong>
                    </div>
                  </div>
                </div>

                {/* Key Contacts */}
                <div className="content-card" style={{border:'1px solid #e5e7eb', padding:'1.5rem'}}>
                  <h3 style={{margin:'0 0 1rem 0', fontSize:'1.1rem', fontWeight:'600'}}>Key Contacts</h3>
                  <div style={{display:'flex', flexDirection:'column', gap:'0.75rem'}}>
                    <div style={{display:'flex', alignItems:'center', gap:'1rem', padding:'0.75rem', border:'1px solid #e5e7eb', borderRadius:'0.5rem'}}>
                      <div style={{width:'40px', height:'40px', borderRadius:'50%', backgroundColor:'#f3f4f6', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.8rem', fontWeight:'600'}}>
                        JD
                      </div>
                      <div style={{flex:1}}>
                        <div style={{fontWeight:'600'}}>John Doe</div>
                        <div style={{color:'#6b7280', fontSize:'0.85rem'}}>CEO</div>
                      </div>
                      <div style={{textAlign:'right'}}>
                        <div style={{fontSize:'0.85rem'}}>+1-555-0104</div>
                        <div style={{fontSize:'0.85rem', color:'#6b7280'}}>john@company.com</div>
                      </div>
                    </div>
                    <div style={{display:'flex', alignItems:'center', gap:'1rem', padding:'0.75rem', border:'1px solid #e5e7eb', borderRadius:'0.5rem'}}>
                      <div style={{width:'40px', height:'40px', borderRadius:'50%', backgroundColor:'#f3f4f6', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.8rem', fontWeight:'600'}}>
                        JD
                      </div>
                      <div style={{flex:1}}>
                        <div style={{fontWeight:'600'}}>Jane Doe</div>
                        <div style={{color:'#6b7280', fontSize:'0.85rem'}}>HR Manager</div>
                      </div>
                      <div style={{textAlign:'right'}}>
                        <div style={{fontSize:'0.85rem'}}>+1-555-0105</div>
                        <div style={{fontSize:'0.85rem', color:'#6b7280'}}>jane@company.com</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Company Contact Details */}
                <div className="content-card" style={{border:'1px solid #e5e7eb', padding:'1.5rem'}}>
                  <h3 style={{margin:'0 0 1rem 0', fontSize:'1.1rem', fontWeight:'600'}}>Company Contact Details</h3>
                  <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem'}}>
                    <div>
                      <span style={{color:'#6b7280', fontSize:'0.85rem'}}>Founded Year</span><br/>
                      <strong>{user.foundedYear || '2015'}</strong>
                    </div>
                    <div>
                      <span style={{color:'#6b7280', fontSize:'0.85rem'}}>Employees</span><br/>
                      <strong>{user.employees || '50-200'}</strong>
                    </div>
                    <div>
                      <span style={{color:'#6b7280', fontSize:'0.85rem'}}>Revenue</span><br/>
                      <strong>{user.revenue || '$10M+'}</strong>
                    </div>
                    <div>
                      <span style={{color:'#6b7280', fontSize:'0.85rem'}}>Website</span><br/>
                      <strong>{user.website || 'company.com'}</strong>
                    </div>
                  </div>
                </div>

                {/* Company Verification */}
                <div className="content-card" style={{border:'1px solid #e5e7eb', padding:'1.5rem'}}>
                  <h3 style={{margin:'0 0 1rem 0', fontSize:'1.1rem', fontWeight:'600'}}>Company Verification Details</h3>
                  <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem'}}>
                    <div>
                      <span style={{color:'#6b7280', fontSize:'0.85rem'}}>Verified</span><br/>
                      <strong>{user.status === 'Active' ? 'Yes' : 'No'}</strong>
                    </div>
                    <div>
                      <span style={{color:'#6b7280', fontSize:'0.85rem'}}>Verification Date</span><br/>
                      <strong>{user.joined}</strong>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Documents */}
            <div className="content-card" style={{border:'1px solid #e5e7eb', padding:'1.5rem'}}>
              <h3 style={{margin:'0 0 1rem 0', fontSize:'1.1rem', fontWeight:'600'}}>{isCompany ? 'Documents' : 'Documents'}</h3>
              <div style={{display:'flex', flexDirection:'column', gap:'0.75rem'}}>
                {(user.documents || []).map((doc, index) => (
                  <div key={index} style={{display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0.75rem', border:'1px solid #e5e7eb', borderRadius:'0.5rem'}}>
                    <div style={{display:'flex', alignItems:'center', gap:'0.5rem'}}>
                      <Icon d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                      <div>
                        <div style={{fontWeight:'500'}}>{doc}</div>
                        <div style={{fontSize:'0.8rem', color:'#6b7280'}}>2.4 MB • Jan 15, 2025</div>
                      </div>
                    </div>
                    <button style={{padding:'0.25rem', border:'1px solid #d1d5db', borderRadius:'0.25rem', background:'white', cursor:'pointer'}}>↓</button>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Profiles */}
            <div className="content-card" style={{border:'1px solid #e5e7eb', padding:'1.5rem'}}>
              <h3 style={{margin:'0 0 1rem 0', fontSize:'1.1rem', fontWeight:'600'}}>{isCompany ? 'Company Profiles' : 'Social Profiles'}</h3>
              <div style={{display:'flex', flexDirection:'column', gap:'0.75rem'}}>
                {isCompany ? (
                  <>
                    {user.socialProfiles?.linkedin && (
                      <div>
                        <div style={{fontWeight:'500', marginBottom:'0.25rem'}}>Company LinkedIn</div>
                        <a href={user.socialProfiles.linkedin} style={{color:'#3b82f6', textDecoration:'none', fontSize:'0.9rem'}}>
                          {user.socialProfiles.linkedin.replace('https://linkedin.com/company/', '') || 'No LinkedIn'}
                        </a>
                      </div>
                    )}
                    {user.socialProfiles?.twitter && (
                      <div>
                        <div style={{fontWeight:'500', marginBottom:'0.25rem'}}>Twitter Profile</div>
                        <a href={user.socialProfiles.twitter} style={{color:'#3b82f6', textDecoration:'none', fontSize:'0.9rem'}}>
                          {user.socialProfiles.twitter.replace('https://twitter.com/', '') || 'No Twitter'}
                        </a>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    {user.socialProfiles?.linkedin && (
                      <div>
                        <div style={{fontWeight:'500', marginBottom:'0.25rem'}}>LinkedIn Profile</div>
                        <a href={user.socialProfiles.linkedin} style={{color:'#3b82f6', textDecoration:'none', fontSize:'0.9rem'}}>
                          {user.socialProfiles.linkedin.replace('https://linkedin.com/in/', '') || 'No LinkedIn'}
                        </a>
                      </div>
                    )}
                    {user.socialProfiles?.github && (
                      <div>
                        <div style={{fontWeight:'500', marginBottom:'0.25rem'}}>GitHub Profile</div>
                        <a href={user.socialProfiles.github} style={{color:'#3b82f6', textDecoration:'none', fontSize:'0.9rem'}}>
                          {user.socialProfiles.github.replace('https://github.com/', '') || 'No GitHub'}
                        </a>
                      </div>
                    )}
                    <div>
                      <div style={{fontWeight:'500', marginBottom:'0.25rem'}}>Portfolio Website</div>
                      <a href={user.portfolio || '#'} style={{color:'#3b82f6', textDecoration:'none', fontSize:'0.9rem'}}>
                        {user.portfolio || 'No Portfolio'}
                      </a>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div style={{display:'flex', flexDirection:'column', gap:'1.5rem'}}>
            {/* Message to User */}
            <div className="content-card" style={{border:'1px solid #e5e7eb', padding:'1.5rem'}}>
              <h3 style={{margin:'0 0 1rem 0', fontSize:'1.1rem', fontWeight:'600'}}>Message to User</h3>
              <textarea 
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="Type your reply..."
                style={{
                  width:'100%', 
                  minHeight:'100px', 
                  padding:'0.75rem', 
                  border:'1px solid #d1d5db', 
                  borderRadius:'0.5rem', 
                  resize:'vertical',
                  fontFamily:'inherit',
                  fontSize:'0.9rem',
                  marginBottom:'0.75rem'
                }}
              />
              <button 
                onClick={handleSendMessage}
                style={{
                  width:'100%', 
                  padding:'0.75rem', 
                  background:'#1f2937', 
                  color:'white', 
                  border:'none', 
                  borderRadius:'0.5rem', 
                  cursor:'pointer',
                  fontWeight:'500'
                }}
              >
                ▶ Send Message
              </button>
            </div>

            {/* Internal Note */}
            <div className="content-card" style={{border:'1px solid #e5e7eb', padding:'1.5rem'}}>
              <h3 style={{margin:'0 0 1rem 0', fontSize:'1.1rem', fontWeight:'600'}}>Internal Note</h3>
              <textarea 
                value={internalNote}
                onChange={(e) => setInternalNote(e.target.value)}
                placeholder="Add an internal note..."
                style={{
                  width:'100%', 
                  minHeight:'100px', 
                  padding:'0.75rem', 
                  border:'1px solid #d1d5db', 
                  borderRadius:'0.5rem', 
                  resize:'vertical',
                  fontFamily:'inherit',
                  fontSize:'0.9rem',
                  marginBottom:'0.75rem'
                }}
              />
              <button 
                onClick={handleAddNote}
                style={{
                  width:'100%', 
                  padding:'0.75rem', 
                  background:'#1f2937', 
                  color:'white', 
                  border:'none', 
                  borderRadius:'0.5rem', 
                  cursor:'pointer',
                  fontWeight:'500'
                }}
              >
                Add Note
              </button>
            </div>

            {/* Activity Timeline */}
            <div className="content-card" style={{border:'1px solid #e5e7eb', padding:'1.5rem'}}>
              <h3 style={{margin:'0 0 1rem 0', fontSize:'1.1rem', fontWeight:'600'}}>Activity Timeline</h3>
              <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>
                <div style={{display:'flex', alignItems:'center', gap:'0.75rem'}}>
                  <div style={{width:'8px', height:'8px', borderRadius:'50%', backgroundColor:'#10b981'}}></div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:'500', fontSize:'0.9rem'}}>Updated Resume</div>
                    <div style={{fontSize:'0.8rem', color:'#6b7280'}}>2:30 PM • Jan 15, 2025</div>
                  </div>
                </div>
                <div style={{display:'flex', alignItems:'center', gap:'0.75rem'}}>
                  <div style={{width:'8px', height:'8px', borderRadius:'50%', backgroundColor:'#3b82f6'}}></div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:'500', fontSize:'0.9rem'}}>Applied for UI Design Position</div>
                    <div style={{fontSize:'0.8rem', color:'#6b7280'}}>2:30 PM • Jan 15, 2025</div>
                  </div>
                </div>
                <div style={{display:'flex', alignItems:'center', gap:'0.75rem'}}>
                  <div style={{width:'8px', height:'8px', borderRadius:'50%', backgroundColor:'#f59e0b'}}></div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:'500', fontSize:'0.9rem'}}>Completed Mock Interview</div>
                    <div style={{fontSize:'0.8rem', color:'#6b7280'}}>2:30 PM • Jan 15, 2025</div>
                  </div>
                </div>
                <div style={{display:'flex', alignItems:'center', gap:'0.75rem'}}>
                  <div style={{width:'8px', height:'8px', borderRadius:'50%', backgroundColor:'#ef4444'}}></div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:'500', fontSize:'0.9rem'}}>Submitted Support Request</div>
                    <div style={{fontSize:'0.8rem', color:'#6b7280'}}>2:30 PM • Jan 15, 2025</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Other Tab Contents */}
      {activeTab !== 'Profile Information' && (
        <div className="content-card" style={{border:'1px solid #e5e7eb', padding:'2rem', textAlign:'center', marginTop:'1.5rem'}}>
          <h3 style={{color:'#6b7280'}}>Content for "{activeTab}" tab</h3>
          <p style={{color:'#9ca3af'}}>This section is under development.</p>
        </div>
      )}
    </>
  );
};

export default UserProfilePage;