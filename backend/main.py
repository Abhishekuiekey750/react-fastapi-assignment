from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from typing import List
from enum import Enum
from uuid import uuid4

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

vendors = []

class Category(str, Enum):
    staffing = "Staffing Agency"
    freelance = "Freelance Platform"
    consultant = "Consultant"

class Vendor(BaseModel):
    id: str
    name: str
    category: Category
    contact_email: EmailStr
    status: str = "Pending Approval"

class VendorCreate(BaseModel):
    name: str
    category: Category
    contact_email: EmailStr

@app.post("/vendors")
def add_vendor(vendor: VendorCreate):
    new_vendor = Vendor(
        id=str(uuid4()),
        name=vendor.name,
        category=vendor.category,
        contact_email=vendor.contact_email,
        status="Pending Approval",
    )
    vendors.append(new_vendor)
    return new_vendor

@app.patch("/vendors/{vendor_id}/approve", response_model=Vendor)
def approve_vendor(vendor_id: str):
    for index, vendor in enumerate(vendors):
        if vendor.id == vendor_id:
            updated_vendor = vendor.model_copy(update={"status": "Approved"})
            vendors[index] = updated_vendor
            return updated_vendor
    raise HTTPException(status_code=404, detail="Vendor not found")

@app.get("/vendors", response_model=List[Vendor])
def get_vendors():
    return vendors

@app.get("/health")
def health_check():
    return {"ok": True}
