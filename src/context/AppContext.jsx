import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  INITIAL_STAFF,
  SERVICES_CATALOG,
  INITIAL_REQUESTS,
  INITIAL_UNIHELP_POSTS
} from '../data/mockData';

const AppContext = createContext();

export const USERS = {
  student: {
    id: 'user-stu-1',
    name: 'Aarav Sharma',
    role: 'student',
    studentId: 'CS21B042',
    department: 'Computer Science & Engineering',
    email: 'aarav.sharma@college.edu',
    avatar: 'AS',
  },
  staff: {
    id: 'staff-1',
    name: 'Dr. Meenakshi Sundaram',
    role: 'staff',
    roleTitle: 'Dean of Academic Affairs',
    department: 'Academic Office',
    email: 'dean.academics@college.edu',
    avatar: 'MS',
  },
  admin: {
    id: 'user-adm-1',
    name: 'Central Admin Controller',
    role: 'admin',
    department: 'Campus Administration',
    email: 'admin.director@college.edu',
    avatar: 'AD',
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
      id: 'notif-1',
      title: 'Request Update',
      message: 'Your Bonafide Certificate request (REQ-2026-0891) is now In Progress.',
      time: '15 mins ago',
      read: false,
      type: 'info',
    },
    {
      id: 'notif-2',
      title: 'New Service Added',
      message: 'Digital On-Duty (OD) approval workflow is now live.',
      time: '2 hours ago',
      read: false,
      type: 'success',
    },
    {
      id: 'notif-3',
      title: 'Dean Availability Change',
      message: 'Dr. Meenakshi is currently In Office until 3:30 PM.',
      time: '4 hours ago',
      read: true,
      type: 'system',
    }
  ]);

  // Sync current user when role changes
  useEffect(() => {
    setCurrentUser(USERS[currentRole]);
  }, [currentRole]);

  // Check if a request has breached its SLA
  const isRequestOverdue = (request) => {
    if (request.status === 'Resolved' || request.status === 'Rejected') return false;
    const submittedTime = new Date(request.submittedAt).getTime();
    const currentTime = new Date().getTime();
    const elapsedHours = (currentTime - submittedTime) / (1000 * 60 * 60);
    return elapsedHours > request.slaHours;
  };

  // Student creates a new request
  const createRequest = (newReqData) => {
    const ticketId = `REQ-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date();
    
    // Find department/staff default
    const matchingService = SERVICES_CATALOG.find(s => s.id === newReqData.serviceId);
    const department = matchingService ? matchingService.department : 'General Administration';

    const newRequest = {
      id: `req-${Date.now()}`,
      ticketNumber: ticketId,
      title: newReqData.title,
      serviceId: newReqData.serviceId,
      serviceTitle: matchingService ? matchingService.title : newReqData.title,
      department: department,
      studentName: newReqData.isAnonymous ? 'Anonymous Student' : currentUser.name,
      studentId: newReqData.isAnonymous ? 'ANON' : (currentUser.studentId || 'N/A'),
      studentEmail: newReqData.isAnonymous ? 'anonymous@college.edu' : currentUser.email,
      isAnonymous: Boolean(newReqData.isAnonymous),
      priority: newReqData.priority || 'Medium',
      status: 'Submitted',
      slaHours: matchingService ? matchingService.slaHours : 24,
      submittedAt: now.toISOString(),
      assignedStaff: department === 'Academic Office' ? 'Dr. Meenakshi Sundaram' : 'Assigned Staff',
      description: newReqData.description,
      attachedFiles: newReqData.attachedFiles || [],
      timeline: [
        {
          status: 'Submitted',
          time: 'Just now',
          note: `Request registered successfully via UniServe portal`
        }
      ],
      staffComments: '',
    };

    setRequests(prev => [newRequest, ...prev]);

    // Add notification
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: 'Request Submitted',
        message: `Ticket #${ticketId} created under ${department}. Expected SLA: ${newRequest.slaHours}h`,
        time: 'Just now',
        read: false,
        type: 'success',
      },
      ...prev
    ]);

    return newRequest;
  };

  // Staff or Admin updates ticket status & comments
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

    // Alert notification
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: 'Status Updated',
        message: `Ticket has been updated to "${newStatus}" by ${currentUser.name}.`,
        time: 'Just now',
        read: false,
        type: newStatus === 'Resolved' ? 'success' : (newStatus === 'Rejected' ? 'error' : 'info'),
      },
      ...prev
    ]);
  };

  // Admin reassigns a ticket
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
              note: `Admin reassigned ticket to ${newStaffName} (${newDepartment})`
            }
          ]
        };
      }
      return req;
    }));
  };

  // 1-Click dynamic availability status for staff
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

    // Trigger notification
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: 'Availability Broadcast',
        message: `Your availability status is now set to "${newStatus}".`,
        time: 'Just now',
        read: false,
        type: 'info'
      },
      ...prev
    ]);
  };

  // UniHelp functions
  const createUniHelpPost = (postData) => {
    const newPost = {
      id: `post-${Date.now()}`,
      title: postData.title,
      content: postData.content,
      category: postData.category || 'General',
      author: `${currentUser.name} (${currentUser.studentId || 'Member'})`,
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
      author: `${currentUser.name} (${currentUser.role === 'staff' ? 'Staff' : 'Student'})`,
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
