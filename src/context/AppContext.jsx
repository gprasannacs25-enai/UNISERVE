import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  INITIAL_STAFF,
  SERVICES_CATALOG,
  INITIAL_REQUESTS,
  INITIAL_UNIHELP_POSTS,
  BMSCE_CAMPUS_INFO
} from '../data/mockData';

const AppContext = createContext();

export const USERS = {
  student: {
    id: 'bms-stu-1',
    name: 'Aarav Sharma',
    role: 'student',
    studentId: '1BM22CS042',
    department: 'Dept of Computer Science & Engineering',
    email: 'aarav.cs22@bmsce.ac.in',
    avatar: 'AS',
    college: 'BMSCE',
  },
  staff: {
    id: 'bms-staff-1',
    name: 'Dr. B. Ravishankar',
    role: 'staff',
    roleTitle: 'Dean (Academic)',
    department: 'Office of Dean Academics',
    email: 'dean.academic@bmsce.ac.in',
    avatar: 'BR',
    college: 'BMSCE',
  },
  admin: {
    id: 'bms-adm-1',
    name: 'BMSCE Central Administration',
    role: 'admin',
    department: 'Office of the Principal & Registrar',
    email: 'admin.office@bmsce.ac.in',
    avatar: 'BM',
    college: 'BMSCE',
  },
};

export const AppProvider = ({ children }) => {
  const [currentRole, setCurrentRole] = useState('student'); // 'student' | 'staff' | 'admin'
  const [currentUser, setCurrentUser] = useState(USERS.student);
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [staffList, setStaffList] = useState(INITIAL_STAFF);
  const [uniHelpPosts, setUniHelpPosts] = useState(INITIAL_UNIHELP_POSTS);
  const [notifications, setNotifications] = useState([
    {
      id: 'notif-bms-1',
      title: 'SSP Scholarship Verification',
      message: 'Your Bonafide Certificate request (BMS-2026-0891) has been endorsed by Proctor and is in progress at PJ Block.',
      time: '12 mins ago',
      read: false,
      type: 'info',
    },
    {
      id: 'notif-bms-2',
      title: 'Dean Academics Presence',
      message: 'Dr. B. Ravishankar is currently In Office at PJ-201 until 3:30 PM.',
      time: '1 hour ago',
      read: false,
      type: 'system',
    },
    {
      id: 'notif-bms-3',
      title: 'CCF Wi-Fi Advisory',
      message: 'Access point SSL root certificates renewed in Mechanical Block.',
      time: '3 hours ago',
      read: true,
      type: 'success',
    }
  ]);

  useEffect(() => {
    setCurrentUser(USERS[currentRole]);
  }, [currentRole]);

  const isRequestOverdue = (request) => {
    if (request.status === 'Resolved' || request.status === 'Rejected') return false;
    const submittedTime = new Date(request.submittedAt).getTime();
    const currentTime = new Date().getTime();
    const elapsedHours = (currentTime - submittedTime) / (1000 * 60 * 60);
    return elapsedHours > request.slaHours;
  };

  const createRequest = (newReqData) => {
    const ticketId = `BMS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date();
    
    const matchingService = SERVICES_CATALOG.find(s => s.id === newReqData.serviceId);
    const department = matchingService ? matchingService.department : 'Central Administration';

    const newRequest = {
      id: `req-bms-${Date.now()}`,
      ticketNumber: ticketId,
      title: newReqData.title,
      serviceId: newReqData.serviceId,
      serviceTitle: matchingService ? matchingService.title : newReqData.title,
      department: department,
      studentName: newReqData.isAnonymous ? 'Anonymous BMSCE Student' : currentUser.name,
      studentId: newReqData.isAnonymous ? 'ANON' : (currentUser.studentId || '1BM22CS042'),
      studentEmail: newReqData.isAnonymous ? 'anonymous@bmsce.ac.in' : currentUser.email,
      isAnonymous: Boolean(newReqData.isAnonymous),
      priority: newReqData.priority || 'Medium',
      status: 'Submitted',
      slaHours: matchingService ? matchingService.slaHours : 24,
      submittedAt: now.toISOString(),
      assignedStaff: department.includes('Academic') ? 'Dr. B. Ravishankar' : 'Department Coordinator',
      description: newReqData.description,
      attachedFiles: newReqData.attachedFiles || [],
      timeline: [
        {
          status: 'Submitted',
          time: 'Just now',
          note: `Registered on BMSCE UniServe Portal with digital audit token`
        }
      ],
      staffComments: '',
    };

    setRequests(prev => [newRequest, ...prev]);

    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: 'BMSCE Ticket Registered',
        message: `Ticket #${ticketId} created under ${department}. SLA target: ${newRequest.slaHours}h.`,
        time: 'Just now',
        read: false,
        type: 'success',
      },
      ...prev
    ]);

    return newRequest;
  };

  const updateRequestStatus = (requestId, newStatus, staffComments = '') => {
    setRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const updatedTimeline = [
          ...req.timeline,
          {
            status: newStatus,
            time: `Today, ${timeNow}`,
            note: staffComments ? `Staff Note: ${staffComments}` : `Status transitioned to ${newStatus}`
          }
        ];

        return {
          ...req,
          status: newStatus,
          staffComments: staffComments || req.staffComments,
          timeline: updatedTimeline,
        };
      }
      return req;
    }));

    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: 'Status Updated',
        message: `BMSCE ticket updated to "${newStatus}" by ${currentUser.name}.`,
        time: 'Just now',
        read: false,
        type: newStatus === 'Resolved' ? 'success' : (newStatus === 'Rejected' ? 'error' : 'info'),
      },
      ...prev
    ]);
  };

  const reassignRequest = (requestId, newStaffName, newDepartment) => {
    setRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        return {
          ...req,
          assignedStaff: newStaffName,
          department: newDepartment || req.department,
          timeline: [
            ...req.timeline,
            {
              status: req.status,
              time: 'Just now',
              note: `Administrative reassignment to ${newStaffName} (${newDepartment})`
            }
          ]
        };
      }
      return req;
    }));
  };

  const updateStaffStatus = (staffId, newStatus, newNote = '') => {
    setStaffList(prev => prev.map(staff => {
      if (staff.id === staffId) {
        return {
          ...staff,
          status: newStatus,
          statusNote: newNote || staff.statusNote,
          lastUpdated: 'Just now'
        };
      }
      return staff;
    }));

    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: 'Status Broadcast',
        message: `Physical presence broadcast updated to "${newStatus}".`,
        time: 'Just now',
        read: false,
        type: 'info'
      },
      ...prev
    ]);
  };

  const createUniHelpPost = (postData) => {
    const newPost = {
      id: `post-bms-${Date.now()}`,
      title: postData.title,
      content: postData.content,
      category: postData.category || 'General',
      author: `${currentUser.name} (${currentUser.studentId || 'BMSCE Faculty'})`,
      upvotes: 1,
      createdAt: 'Just now',
      hasAcceptedAnswer: false,
      suggestedServiceId: postData.suggestedServiceId || null,
      suggestedServiceTitle: postData.suggestedServiceTitle || null,
      answers: []
    };
    setUniHelpPosts(prev => [newPost, ...prev]);
    return newPost;
  };

  const upvoteUniHelpPost = (postId) => {
    setUniHelpPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return { ...post, upvotes: post.upvotes + 1 };
      }
      return post;
    }));
  };

  const addUniHelpAnswer = (postId, answerText) => {
    const newAns = {
      id: `ans-${Date.now()}`,
      author: `${currentUser.name} (${currentUser.role === 'staff' ? 'Faculty' : 'BMSCE Student'})`,
      content: answerText,
      upvotes: 0,
      isAccepted: false,
      createdAt: 'Just now',
    };

    setUniHelpPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          answers: [...post.answers, newAns]
        };
      }
      return post;
    }));
  };

  const acceptUniHelpAnswer = (postId, answerId) => {
    setUniHelpPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          hasAcceptedAnswer: true,
          answers: post.answers.map(ans => ({
            ...ans,
            isAccepted: ans.id === answerId
          }))
        };
      }
      return post;
    }));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <AppContext.Provider
      value={{
        campusInfo: BMSCE_CAMPUS_INFO,
        currentRole,
        setCurrentRole,
        currentUser,
        requests,
        staffList,
        servicesCatalog: SERVICES_CATALOG,
        uniHelpPosts,
        notifications,
        createRequest,
        updateRequestStatus,
        reassignRequest,
        updateStaffStatus,
        createUniHelpPost,
        upvoteUniHelpPost,
        addUniHelpAnswer,
        acceptUniHelpAnswer,
        isRequestOverdue,
        markAllNotificationsAsRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
