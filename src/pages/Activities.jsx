import React, { useState } from 'react';
import { 
  Typography, Box, Card, CardContent, Button, TextField, 
  Dialog, DialogActions, DialogContent, DialogTitle,
  MenuItem, Select, InputLabel, FormControl, IconButton, Chip
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { useData } from '../DataContext';
import { format, parseISO } from 'date-fns';
import { getCategoryLabel, getSubCategoryLabel } from '../constants/categories';

const Activities = () => {
  const { activities, goals, addActivity, deleteActivity } = useData();
  const [open, setOpen] = useState(false);
  const [newActivity, setNewActivity] = useState({ title: '', goalId: '' });

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setNewActivity({ title: '', goalId: '' });
  };

  const handleSave = () => {
    if (newActivity.title.trim()) {
      addActivity(newActivity);
      handleClose();
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap : 'wrap', gap : 2 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, background: 'linear-gradient(45deg, #00f2fe, #b983ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Activities Log
        </Typography>
        <Button variant="contained" color="secondary" startIcon={<AddIcon />} onClick={handleOpen}>
          Log Activity
        </Button>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {activities.length === 0 ? (
          <Typography color="text.secondary">No activities logged yet.</Typography>
        ) : (
          activities.map(activity => {
            const relatedGoal = goals.find(g => g.id === activity.goalId);
            return (
              <Card className="glass-card" key={activity.id}>
                <CardContent sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2, p: 2, '&:last-child': { pb: 2 } }}>
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="h6">{activity.title}</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                      {format(parseISO(activity.createdAt), 'MMMM d, yyyy - h:mm a')}
                    </Typography>
                  </Box>
                  {relatedGoal && (
                    <Box sx={{ mr: 'auto', display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      <Chip 
                        label={getCategoryLabel(relatedGoal.type)} 
                        size="small" 
                        color={relatedGoal.type === 'academic_work' ? 'primary' : (relatedGoal.type === 'personal_dev' ? 'secondary' : 'default')} 
                      />
                      {relatedGoal.subCategory && (
                        <Chip 
                          label={getSubCategoryLabel(relatedGoal.type, relatedGoal.subCategory)} 
                          size="small" 
                          variant="outlined" 
                        />
                      )}
                    </Box>
                  )}
                  <IconButton color="error" onClick={() => deleteActivity(activity.id)}>
                    <DeleteIcon />
                  </IconButton>
                </CardContent>
              </Card>
            );
          })
        )}
      </Box>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm" PaperProps={{ className: 'glass-panel' }}>
        <DialogTitle>Log New Activity</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="What did you do?"
            fullWidth
            variant="outlined"
            value={newActivity.title}
            onChange={(e) => setNewActivity({ ...newActivity, title: e.target.value })}
            sx={{ mb: 3, mt: 1 }}
          />
          <FormControl fullWidth>
            <InputLabel id="goal-select-label">Associated Goal (Optional)</InputLabel>
            <Select
              labelId="goal-select-label"
              value={newActivity.goalId}
              label="Associated Goal (Optional)"
              onChange={(e) => setNewActivity({ ...newActivity, goalId: e.target.value })}
            >
              <MenuItem value="">
                <em>None</em>
              </MenuItem>
              {goals.map(goal => (
                <MenuItem key={goal.id} value={goal.id}>{goal.title}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSave} variant="contained" color="secondary">Save Activity</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Activities;
