import React from 'react';
import { Typography, Grid, Card, CardContent, Box, LinearProgress, List, ListItem, ListItemText, Chip } from '@mui/material';
import { useData } from '../DataContext';
import { format, parseISO } from 'date-fns';
import { getCategoryLabel } from '../constants/categories';

const Dashboard = () => {
  const { goals, activities, transactions } = useData();

  const totalGoals = goals.length;
  const completedGoals = goals.filter(g => g.completed).length;
  const progress = totalGoals === 0 ? 0 : (completedGoals / totalGoals) * 100;

  const recentActivities = activities.slice(0, 5); // Get latest 5
  
  const totalIncome = (transactions || []).filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = (transactions || []).filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const balance = totalIncome - totalExpense;

  return (
    <>
      <Typography variant="h4" gutterBottom sx={{ mb: 4, fontWeight: 700, background: 'linear-gradient(45deg, #00f2fe, #b983ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        Dashboard
      </Typography>

      <Grid container spacing={3} sx={{ flexWrap: 'wrap', width: '100%' }}>
        {/* Progress Card */}
        <Grid size={{ xs: 12, sm: 4 }}>
          <Card className="glass-card" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom color="primary">
                Overall Goal Progress
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Box sx={{ width: '100%', mr: 2 }}>
                  <LinearProgress variant="determinate" value={progress} sx={{ height: 10, borderRadius: 5 }} />
                </Box>
                <Box sx={{ minWidth: 35 }}>
                  <Typography variant="body2" color="text.secondary">{`${Math.round(progress)}%`}</Typography>
                </Box>
              </Box>
              <Typography variant="body2" color="text.secondary">
                {completedGoals} of {totalGoals} goals completed.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Stats Card */}
        <Grid size={{ xs: 12, sm: 4 }}>
          <Card className="glass-card" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom color="secondary">
                Activity Summary
              </Typography>
              <Typography variant="h3" sx={{ mt: 2, fontWeight: 700 }}>
                {activities.length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total activities logged
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Finance Widget Card */}
        <Grid size={{ xs: 12, sm: 4 }}>
          <Card className="glass-card" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom color="text.secondary">
                Financial Balance
              </Typography>
              <Typography variant="h3" sx={{ mt: 2, fontWeight: 700, color: balance >= 0 ? '#03dac6' : '#cf6679' }}>
                ₹{balance.toFixed(2)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                In: ₹{totalIncome.toFixed(2)} | Out: ₹{totalExpense.toFixed(2)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Activities */}
        <Grid size={12}>
          <Card className="glass-card">
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recent Activities
              </Typography>
              {recentActivities.length === 0 ? (
                <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                  No activities logged yet. Go to Activities to add one!
                </Typography>
              ) : (
                <List>
                  {recentActivities.map(activity => {
                    const relatedGoal = goals.find(g => g.id === activity.goalId);
                    return (
                      <ListItem key={activity.id} divider>
                        <ListItemText 
                          primary={activity.title}
                          secondary={format(parseISO(activity.createdAt), 'MMM d, yyyy h:mm a')}
                        />
                        {relatedGoal && (
                          <Chip 
                            label={relatedGoal.title} 
                            size="small" 
                            color={relatedGoal.type === 'academic_work' ? 'primary' : (relatedGoal.type === 'personal_dev' ? 'secondary' : 'default')} 
                            variant="outlined" 
                          />
                        )}
                      </ListItem>
                    );
                  })}
                </List>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      
    </>
  );
};

export default Dashboard;
