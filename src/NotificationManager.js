export const requestNotificationPermission = () => {
  if (!("Notification" in window)) {
    console.log("This browser does not support desktop notification");
    return;
  }
  if (Notification.permission !== "denied") {
    Notification.requestPermission().then((permission) => {
      if (permission === "granted") {
        console.log("Notification permission granted.");
      }
    });
  }
};

export const sendNotification = (title, body) => {
  if (Notification.permission === "granted") {
    new Notification(title, {
      body,
      icon: '/vite.svg', // generic icon
    });
  }
};

// Map to keep track of triggered reminders so we don't spam
const triggeredReminders = new Set();

export const checkReminders = (goals, showInAppNotification) => {
  if (!goals || goals.length === 0) return;

  const now = new Date();

  goals.forEach(goal => {
    if (goal.completed) return;
    
    // Check deadline
    if (goal.deadline) {
      const deadlineDate = new Date(goal.deadline);
      const timeDiffMs = deadlineDate.getTime() - now.getTime();
      
      // timeDiffMs is time remaining until deadline.
      // We want to trigger when time remaining is less than or equal to the reminderOffset
      // and greater than 0 (deadline not passed yet)
      if (timeDiffMs > 0 && goal.reminderOffset !== '' && goal.reminderOffset !== undefined) {
        const offsetMs = goal.reminderOffset * 60000; // Convert minutes to milliseconds
        
        // If the remaining time just crossed the offset threshold (we check within a 1-minute window since interval is 60s)
        // Actually, just check if it's within the offset and hasn't been triggered
        if (timeDiffMs <= offsetMs) {
          const reminderKey = `${goal.id}-deadline-${goal.reminderOffset}`;
          if (!triggeredReminders.has(reminderKey)) {
            const timeStr = goal.reminderOffset === 0 ? 'now' : goal.reminderOffset >= 60 ? `${goal.reminderOffset/60} hour(s)` : `${goal.reminderOffset} minutes`;
            sendNotification('Goal Deadline Reminder', `Goal "${goal.title}" is due in ${timeStr}!`);
            if (showInAppNotification) showInAppNotification('Goal Deadline Reminder', `Goal "${goal.title}" is due in ${timeStr}!`);
            triggeredReminders.add(reminderKey);
          }
        }
      }
    }
  });
};
