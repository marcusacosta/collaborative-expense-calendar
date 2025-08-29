from .user import User
from .group import Group
from .group_member import GroupMember
from .expense import Expense
from .expense_split import ExpenseSplit

# Set up relationships
User.expenses = relationship("Expense", back_populates="payer")
User.group_memberships = relationship("GroupMember", back_populates="user")
User.expense_splits = relationship("ExpenseSplit", back_populates="user")

__all__ = [
    "User",
    "Group", 
    "GroupMember",
    "Expense",
    "ExpenseSplit"
]
