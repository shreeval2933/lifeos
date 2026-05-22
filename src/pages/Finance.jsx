import React, { useState } from 'react';
import { 
  Typography, Box, Card, CardContent, Button, TextField, 
  Dialog, DialogActions, DialogContent, DialogTitle,
  Grid, IconButton, RadioGroup, FormControlLabel, Radio,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon, TrendingUp, TrendingDown } from '@mui/icons-material';
import { useData } from '../DataContext';
import { format, parseISO } from 'date-fns';

const Finance = () => {
  const { transactions, addTransaction, deleteTransaction } = useData();
  const [open, setOpen] = useState(false);
  const [newTx, setNewTx] = useState({ description: '', amount: '', type: 'expense' });

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setNewTx({ description: '', amount: '', type: 'expense' });
  };

  const handleSave = () => {
    if (newTx.description.trim() && newTx.amount > 0) {
      addTransaction({
        description: newTx.description,
        amount: parseFloat(newTx.amount),
        type: newTx.type
      });
      handleClose();
    }
  };

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const balance = totalIncome - totalExpense;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap : 'wrap', gap : 2 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, background: 'linear-gradient(45deg, #00f2fe, #b983ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Money Management
        </Typography>
        <Button variant="contained" color="primary" startIcon={<AddIcon />} onClick={handleOpen}>
          Add Transaction
        </Button>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4, flexWrap: 'wrap', width: '100%' }}>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Card className="glass-card" sx={{ height: '100%', bgcolor: 'rgba(255, 255, 255, 0.05)' }}>
            <CardContent>
              <Typography variant="h6" color="text.secondary">Total Balance</Typography>
              <Typography variant="h3" sx={{ fontWeight: 700, color: balance >= 0 ? '#03dac6' : '#cf6679' }}>
                ₹{balance.toFixed(2)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Card className="glass-card" sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <TrendingUp sx={{ color: '#03dac6', mr: 1 }} />
                <Typography variant="h6" color="text.secondary">Income</Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 600, mt: 1 }}>
                ₹{totalIncome.toFixed(2)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Card className="glass-card" sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <TrendingDown sx={{ color: '#cf6679', mr: 1 }} />
                <Typography variant="h6" color="text.secondary">Expenses</Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 600, mt: 1 }}>
                ₹{totalExpense.toFixed(2)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Typography variant="h5" sx={{ mb: 2 }}>Recent Transactions</Typography>
      {transactions.length === 0 ? (
        <Typography color="text.secondary">No transactions yet.</Typography>
      ) : (
        <TableContainer component={Paper} className="glass-card" sx={{ overflowX: 'auto' }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Date</TableCell>
                <TableCell>Description</TableCell>
                <TableCell align="right">Amount</TableCell>
                <TableCell align="center">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {transactions.map((tx) => (
                <TableRow key={tx.id}>
                  <TableCell>{format(parseISO(tx.createdAt), 'MMM d, yyyy')}</TableCell>
                  <TableCell>{tx.description}</TableCell>
                  <TableCell align="right" sx={{ color: tx.type === 'income' ? '#03dac6' : '#cf6679', fontWeight: 'bold' }}>
                    {tx.type === 'income' ? '+' : '-'}₹{tx.amount.toFixed(2)}
                  </TableCell>
                  <TableCell align="center">
                    <IconButton size="small" color="error" onClick={() => deleteTransaction(tx.id)}>
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm" PaperProps={{ className: 'glass-panel' }}>
        <DialogTitle>Add Transaction</DialogTitle>
        <DialogContent>
          <RadioGroup
            row
            value={newTx.type}
            onChange={(e) => setNewTx({ ...newTx, type: e.target.value })}
            sx={{ mb: 2, mt: 1 }}
          >
            <FormControlLabel value="income" control={<Radio color="primary" />} label="Income" />
            <FormControlLabel value="expense" control={<Radio color="error" />} label="Expense" />
          </RadioGroup>
          <TextField
            autoFocus
            margin="dense"
            label="Description"
            fullWidth
            variant="outlined"
            value={newTx.description}
            onChange={(e) => setNewTx({ ...newTx, description: e.target.value })}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Amount (₹)"
            type="number"
            fullWidth
            variant="outlined"
            value={newTx.amount}
            onChange={(e) => setNewTx({ ...newTx, amount: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSave} variant="contained" color="primary">Save</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Finance;
