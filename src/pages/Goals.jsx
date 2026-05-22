import React, { useState, useEffect } from 'react';
import { 
  Typography, Box, Card, CardContent, Button, TextField, 
  Dialog, DialogActions, DialogContent, DialogTitle,
  Tabs, Tab, IconButton, Checkbox, FormControl, InputLabel, Select, MenuItem, Chip,
  Grid
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon, NotificationsActive, AccessTime } from '@mui/icons-material';
import { useData } from '../DataContext';
import { MAIN_CATEGORIES } from '../constants/categories';
import { format, parseISO } from 'date-fns';

const Goals = () => {
  const { goals, addGoal, updateGoal, deleteGoal, subCategories, addCategory } = useData();
  
  const [activeMainTab, setActiveMainTab] = useState('academic_work');
  
  // The subcategories for the currently active main tab
  const activeSubCategories = subCategories[activeMainTab] || [];
  const [activeSubTabId, setActiveSubTabId] = useState('');

  // When main tab changes, select the first sub tab by default
  useEffect(() => {
    if (activeSubCategories.length > 0) {
      if (!activeSubCategories.find(s => s.id === activeSubTabId)) {
        setActiveSubTabId(activeSubCategories[0].id);
      }
    } else {
      setActiveSubTabId('');
    }
  }, [activeMainTab, activeSubCategories]);

  // Add category state
  const [catOpen, setCatOpen] = useState(false);
  const [newCat, setNewCat] = useState({ label: '', mainType: activeMainTab });

  // Add goal state
  const [open, setOpen] = useState(false);
  const initialNewGoal = { title: '', frequency: 'once', deadline: '', reminderOffset: '' };
  const [newGoal, setNewGoal] = useState(initialNewGoal);

  const handleGoalSave = () => {
    if (newGoal.title.trim() && activeSubTabId) {
      addGoal({ 
        ...newGoal, 
        type: activeMainTab, 
        subCategory: activeSubTabId, 
        completed: false 
      });
      setOpen(false);
      setNewGoal(initialNewGoal);
    }
  };

  const handleCatSave = () => {
    if (newCat.label.trim()) {
      addCategory(newCat.mainType, newCat.label);
      setCatOpen(false);
      setNewCat({ label: '', mainType: activeMainTab });
    }
  };

  const filteredGoals = goals.filter(g => g.type === activeMainTab && g.subCategory === activeSubTabId);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, background: 'linear-gradient(45deg, #00f2fe, #b983ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          My Goals & Routines
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="outlined" color="secondary" onClick={() => { setNewCat({ label: '', mainType: activeMainTab }); setCatOpen(true); }}>
            + New Sub-Tab
          </Button>
          <Button variant="contained" color="primary" startIcon={<AddIcon />} onClick={() => setOpen(true)} disabled={!activeSubTabId}>
            New Goal
          </Button>
        </Box>
      </Box>

      {/* Level 1: Main Category Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'rgba(255,255,255,0.1)', mb: 2 }}>
        <Tabs 
          value={activeMainTab} 
          onChange={(e, val) => setActiveMainTab(val)}
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
        >
          <Tab value="academic_work" label={MAIN_CATEGORIES.academic_work} />
          <Tab value="personal_dev" label={MAIN_CATEGORIES.personal_dev} />
        </Tabs>
      </Box>

      {/* Level 2: Scrollable Sub-Category Tabs */}
      <Box sx={{ mb: 4, bgcolor: 'rgba(0,0,0,0.2)', borderRadius: '12px' }}>
        <Tabs 
          value={activeSubTabId} 
          onChange={(e, val) => setActiveSubTabId(val)}
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
          sx={{ '& .MuiTab-root': { minWidth: 120, fontSize: '0.9rem', minHeight: 40, py: 1 } }}
        >
          {activeSubCategories.map(tab => (
            <Tab key={tab.id} value={tab.id} label={tab.label} />
          ))}
        </Tabs>
      </Box>

      <Grid container spacing={3}>
        {filteredGoals.length === 0 ? (
          <Grid size={12}>
            <Typography color="text.secondary" sx={{ textAlign: 'center', mt: 5, fontStyle: 'italic' }}>
              No goals set for this category yet.
            </Typography>
          </Grid>
        ) : (
          filteredGoals.map(goal => (
            <Grid size={{ xs: 12, md: 6 }} lg={4} key={goal.id}>
              <Card className="glass-card" sx={{ 
                height: '100%',
                opacity: goal.completed ? 0.6 : 1,
                borderLeft: `4px solid ${goal.type === 'academic_work' ? '#b983ff' : '#00f2fe'}`
              }}>
                <CardContent sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                    <Checkbox 
                      checked={goal.completed || false} 
                      onChange={(e) => updateGoal(goal.id, { completed: e.target.checked })}
                      sx={{ color: '#b983ff', '&.Mui-checked': { color: '#00f2fe' } }}
                    />
                    <Typography 
                      variant="h6" 
                      sx={{ flexGrow: 1, mt: 1, textDecoration: goal.completed ? 'line-through' : 'none' }}
                    >
                      {goal.title}
                    </Typography>
                    <IconButton size="small" color="error" onClick={() => deleteGoal(goal.id)}>
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                  
                  <Box sx={{ mt: 'auto', display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    <Chip 
                      size="small" 
                      label={goal.frequency.toUpperCase()} 
                      sx={{ bgcolor: 'rgba(255,255,255,0.1)' }}
                    />
                    {goal.deadline && (
                      <Chip 
                        icon={<AccessTime fontSize="small" />} 
                        size="small" 
                        label={`Due: ${format(parseISO(goal.deadline), 'MMM d, h:mm a')}`} 
                        color="error" variant="outlined"
                      />
                    )}
                    {goal.reminderOffset !== '' && goal.deadline && (
                      <Chip 
                        icon={<NotificationsActive fontSize="small" />} 
                        size="small" 
                        label={`Reminder: ${goal.reminderOffset === 0 ? 'At deadline' : goal.reminderOffset >= 1440 ? (goal.reminderOffset / 1440) + ' day(s) before' : goal.reminderOffset >= 60 ? (goal.reminderOffset / 60) + ' hour(s) before' : goal.reminderOffset + ' min before'}`} 
                        color="secondary" variant="outlined"
                      />
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))
        )}
      </Grid>

      {/* Goal Creation Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm" PaperProps={{ className: 'glass-panel' }}>
        <DialogTitle sx={{ fontWeight: 600 }}>Create Goal in "{activeSubCategories.find(s => s.id === activeSubTabId)?.label}"</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus margin="dense" label="Goal Title" fullWidth variant="outlined"
            value={newGoal.title} onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
            sx={{ mb: 3, mt: 1 }}
          />
          <Grid container spacing={2} sx={{ width: '100%', flexWrap: 'wrap' }}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <FormControl fullWidth>
                <InputLabel>Frequency</InputLabel>
                <Select
                  value={newGoal.frequency}
                  label="Frequency"
                  onChange={(e) => setNewGoal({ ...newGoal, frequency: e.target.value })}
                >
                  <MenuItem value="once">One-time</MenuItem>
                  <MenuItem value="daily">Daily</MenuItem>
                  <MenuItem value="weekly">Weekly</MenuItem>
                  <MenuItem value="monthly">Monthly</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                label="Deadline (Optional)"
                type={newGoal.deadline ? "datetime-local" : "text"}
                onFocus={(e) => { e.target.type = "datetime-local"; }}
                onBlur={(e) => { if (!newGoal.deadline) e.target.type = "text"; }}
                fullWidth
                value={newGoal.deadline}
                onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value, reminderOffset: '' })}
              />
            </Grid>
            <Grid size={12}>
              <FormControl fullWidth disabled={!newGoal.deadline}>
                <InputLabel shrink>Deadline Reminder</InputLabel>
                <Select
                  value={newGoal.reminderOffset}
                  label="Deadline Reminder"
                  onChange={(e) => setNewGoal({ ...newGoal, reminderOffset: e.target.value })}
                  displayEmpty
                >
                  <MenuItem value=""><em>No Reminder</em></MenuItem>
                  <MenuItem value={0}>At time of deadline</MenuItem>
                  <MenuItem value={15}>15 minutes before</MenuItem>
                  <MenuItem value={60}>1 hour before</MenuItem>
                  <MenuItem value={1440}>1 day before</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleGoalSave} variant="contained" color="primary">Save Goal</Button>
        </DialogActions>
      </Dialog>

      {/* Add Category Dialog */}
      <Dialog open={catOpen} onClose={() => setCatOpen(false)} fullWidth maxWidth="xs" PaperProps={{ className: 'glass-panel' }}>
        <DialogTitle>Add Custom Sub-Tab</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus margin="dense" label="Sub-Tab Name" fullWidth variant="outlined"
            value={newCat.label} onChange={(e) => setNewCat({ ...newCat, label: e.target.value })}
            sx={{ mb: 3, mt: 1 }}
          />
          <FormControl fullWidth>
            <InputLabel>Parent Main Category</InputLabel>
            <Select
              value={newCat.mainType}
              label="Parent Main Category"
              onChange={(e) => setNewCat({ ...newCat, mainType: e.target.value })}
            >
              <MenuItem value="academic_work">Academic & Work</MenuItem>
              <MenuItem value="personal_dev">Personal Development</MenuItem>
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setCatOpen(false)}>Cancel</Button>
          <Button onClick={handleCatSave} variant="contained" color="secondary">Add Sub-Tab</Button>
        </DialogActions>
      </Dialog>

    </Box>
  );
};

export default Goals;
