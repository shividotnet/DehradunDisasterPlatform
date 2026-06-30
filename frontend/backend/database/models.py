from sqlalchemy import Column, Integer, String
from .database import Base


class Volunteer(Base):
    __tablename__ = "volunteers"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String, nullable=False)

    email = Column(String, unique=True)

    phone = Column(String)

    age = Column(Integer)

    address = Column(String)

    skill = Column(String)

    experience = Column(Integer)

    availability = Column(String)