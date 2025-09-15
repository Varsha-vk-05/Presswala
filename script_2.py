# Create comprehensive database schema and API documentation
import pandas as pd

# Database schema design
database_schema = {
    "users": {
        "description": "Core user management table",
        "columns": [
            {"name": "id", "type": "UUID", "constraints": "PRIMARY KEY", "description": "Unique user identifier"},
            {"name": "email", "type": "VARCHAR(255)", "constraints": "UNIQUE, NOT NULL", "description": "User email address"},
            {"name": "phone", "type": "VARCHAR(15)", "constraints": "UNIQUE, NOT NULL", "description": "User phone number"},
            {"name": "password_hash", "type": "VARCHAR(255)", "constraints": "NOT NULL", "description": "Encrypted password"},
            {"name": "role", "type": "ENUM", "constraints": "('customer', 'vendor', 'admin', 'delivery')", "description": "User role type"},
            {"name": "full_name", "type": "VARCHAR(255)", "constraints": "NOT NULL", "description": "User full name"},
            {"name": "status", "type": "ENUM", "constraints": "('active', 'inactive', 'suspended')", "description": "Account status"},
            {"name": "created_at", "type": "TIMESTAMP", "constraints": "DEFAULT NOW()", "description": "Account creation time"},
            {"name": "updated_at", "type": "TIMESTAMP", "constraints": "DEFAULT NOW()", "description": "Last update time"}
        ]
    },
    "apartments": {
        "description": "Apartment complex and unit information",
        "columns": [
            {"name": "id", "type": "UUID", "constraints": "PRIMARY KEY", "description": "Unique apartment identifier"},
            {"name": "complex_name", "type": "VARCHAR(255)", "constraints": "NOT NULL", "description": "Apartment complex name"},
            {"name": "tower", "type": "VARCHAR(10)", "constraints": "NOT NULL", "description": "Tower/Building identifier"},
            {"name": "floor", "type": "INTEGER", "constraints": "NOT NULL", "description": "Floor number"},
            {"name": "flat_number", "type": "VARCHAR(20)", "constraints": "NOT NULL", "description": "Flat/Unit number"},
            {"name": "full_address", "type": "TEXT", "constraints": "", "description": "Complete address"},
            {"name": "resident_id", "type": "UUID", "constraints": "FOREIGN KEY (users.id)", "description": "Primary resident"},
            {"name": "created_at", "type": "TIMESTAMP", "constraints": "DEFAULT NOW()", "description": "Record creation time"}
        ]
    },
    "vendors": {
        "description": "Vendor/service provider information",
        "columns": [
            {"name": "id", "type": "UUID", "constraints": "PRIMARY KEY", "description": "Unique vendor identifier"},
            {"name": "user_id", "type": "UUID", "constraints": "FOREIGN KEY (users.id)", "description": "Associated user account"},
            {"name": "business_name", "type": "VARCHAR(255)", "constraints": "NOT NULL", "description": "Vendor business name"},
            {"name": "license_number", "type": "VARCHAR(100)", "constraints": "", "description": "Business license number"},
            {"name": "service_areas", "type": "JSON", "constraints": "", "description": "Areas they service (towers/floors)"},
            {"name": "capacity_per_day", "type": "INTEGER", "constraints": "DEFAULT 50", "description": "Max orders per day"},
            {"name": "rating", "type": "DECIMAL(3,2)", "constraints": "DEFAULT 0.00", "description": "Average rating"},
            {"name": "commission_rate", "type": "DECIMAL(5,2)", "constraints": "DEFAULT 12.00", "description": "Commission percentage"},
            {"name": "status", "type": "ENUM", "constraints": "('active', 'inactive', 'suspended')", "description": "Vendor status"},
            {"name": "created_at", "type": "TIMESTAMP", "constraints": "DEFAULT NOW()", "description": "Registration time"}
        ]
    },
    "orders": {
        "description": "Main order tracking table",
        "columns": [
            {"name": "id", "type": "UUID", "constraints": "PRIMARY KEY", "description": "Unique order identifier"},
            {"name": "order_number", "type": "VARCHAR(20)", "constraints": "UNIQUE, NOT NULL", "description": "Human-readable order number"},
            {"name": "customer_id", "type": "UUID", "constraints": "FOREIGN KEY (users.id)", "description": "Customer placing order"},
            {"name": "vendor_id", "type": "UUID", "constraints": "FOREIGN KEY (vendors.id)", "description": "Assigned vendor"},
            {"name": "apartment_id", "type": "UUID", "constraints": "FOREIGN KEY (apartments.id)", "description": "Pickup/delivery address"},
            {"name": "service_type", "type": "ENUM", "constraints": "('standard', 'express', 'rush')", "description": "Service level"},
            {"name": "status", "type": "ENUM", "constraints": "('placed', 'scheduled', 'picked_up', 'received', 'processing', 'quality_check', 'out_for_delivery', 'delivered', 'completed')", "description": "Current order status"},
            {"name": "pickup_datetime", "type": "TIMESTAMP", "constraints": "", "description": "Scheduled pickup time"},
            {"name": "delivery_datetime", "type": "TIMESTAMP", "constraints": "", "description": "Scheduled delivery time"},
            {"name": "special_instructions", "type": "TEXT", "constraints": "", "description": "Customer instructions"},
            {"name": "total_items", "type": "INTEGER", "constraints": "DEFAULT 0", "description": "Total garment count"},
            {"name": "subtotal", "type": "DECIMAL(10,2)", "constraints": "DEFAULT 0.00", "description": "Order subtotal"},
            {"name": "platform_commission", "type": "DECIMAL(10,2)", "constraints": "DEFAULT 0.00", "description": "Platform commission amount"},
            {"name": "total_amount", "type": "DECIMAL(10,2)", "constraints": "DEFAULT 0.00", "description": "Total payable amount"},
            {"name": "created_at", "type": "TIMESTAMP", "constraints": "DEFAULT NOW()", "description": "Order creation time"},
            {"name": "updated_at", "type": "TIMESTAMP", "constraints": "DEFAULT NOW()", "description": "Last status update"}
        ]
    },
    "order_items": {
        "description": "Individual garments in each order",
        "columns": [
            {"name": "id", "type": "UUID", "constraints": "PRIMARY KEY", "description": "Unique item identifier"},
            {"name": "order_id", "type": "UUID", "constraints": "FOREIGN KEY (orders.id)", "description": "Associated order"},
            {"name": "garment_type", "type": "VARCHAR(100)", "constraints": "NOT NULL", "description": "Type of garment"},
            {"name": "quantity", "type": "INTEGER", "constraints": "DEFAULT 1", "description": "Number of items"},
            {"name": "unit_price", "type": "DECIMAL(8,2)", "constraints": "NOT NULL", "description": "Price per item"},
            {"name": "total_price", "type": "DECIMAL(10,2)", "constraints": "NOT NULL", "description": "Total for this item type"},
            {"name": "special_care", "type": "TEXT", "constraints": "", "description": "Special handling instructions"},
            {"name": "fabric_type", "type": "VARCHAR(100)", "constraints": "", "description": "Fabric material"},
            {"name": "color", "type": "VARCHAR(50)", "constraints": "", "description": "Garment color"}
        ]
    },
    "order_status_history": {
        "description": "Status change tracking",
        "columns": [
            {"name": "id", "type": "UUID", "constraints": "PRIMARY KEY", "description": "Unique history record"},
            {"name": "order_id", "type": "UUID", "constraints": "FOREIGN KEY (orders.id)", "description": "Associated order"},
            {"name": "status", "type": "VARCHAR(50)", "constraints": "NOT NULL", "description": "Status value"},
            {"name": "changed_by", "type": "UUID", "constraints": "FOREIGN KEY (users.id)", "description": "User who made change"},
            {"name": "notes", "type": "TEXT", "constraints": "", "description": "Additional notes"},
            {"name": "photo_url", "type": "VARCHAR(500)", "constraints": "", "description": "Status photo if any"},
            {"name": "created_at", "type": "TIMESTAMP", "constraints": "DEFAULT NOW()", "description": "Status change time"}
        ]
    },
    "payments": {
        "description": "Payment transaction records",
        "columns": [
            {"name": "id", "type": "UUID", "constraints": "PRIMARY KEY", "description": "Unique payment identifier"},
            {"name": "order_id", "type": "UUID", "constraints": "FOREIGN KEY (orders.id)", "description": "Associated order"},
            {"name": "payment_method", "type": "ENUM", "constraints": "('card', 'upi', 'wallet', 'cash')", "description": "Payment method used"},
            {"name": "amount", "type": "DECIMAL(10,2)", "constraints": "NOT NULL", "description": "Payment amount"},
            {"name": "transaction_id", "type": "VARCHAR(100)", "constraints": "", "description": "Gateway transaction ID"},
            {"name": "status", "type": "ENUM", "constraints": "('pending', 'completed', 'failed', 'refunded')", "description": "Payment status"},
            {"name": "created_at", "type": "TIMESTAMP", "constraints": "DEFAULT NOW()", "description": "Payment initiation time"},
            {"name": "completed_at", "type": "TIMESTAMP", "constraints": "", "description": "Payment completion time"}
        ]
    }
}

# API endpoints documentation
api_endpoints = [
    # Authentication
    {
        "method": "POST",
        "endpoint": "/api/auth/login",
        "description": "User login with email/phone and password",
        "body": {"email": "string", "password": "string"},
        "response": {"token": "string", "user": "object", "expires": "timestamp"}
    },
    {
        "method": "POST", 
        "endpoint": "/api/auth/register",
        "description": "New user registration",
        "body": {"email": "string", "phone": "string", "password": "string", "full_name": "string", "role": "string"},
        "response": {"user": "object", "message": "string"}
    },
    
    # Orders
    {
        "method": "POST",
        "endpoint": "/api/orders",
        "description": "Create new ironing service order",
        "body": {"apartment_id": "uuid", "service_type": "string", "pickup_datetime": "timestamp", "items": "array", "special_instructions": "string"},
        "response": {"order": "object", "order_number": "string"}
    },
    {
        "method": "GET",
        "endpoint": "/api/orders/{order_id}",
        "description": "Get order details and status",
        "response": {"order": "object", "status_history": "array", "items": "array"}
    },
    {
        "method": "PUT",
        "endpoint": "/api/orders/{order_id}/status",
        "description": "Update order status (vendor/admin only)",
        "body": {"status": "string", "notes": "string", "photo_url": "string"},
        "response": {"order": "object", "message": "string"}
    },
    
    # Vendor APIs
    {
        "method": "GET",
        "endpoint": "/api/vendor/orders",
        "description": "Get vendor's assigned orders with filters",
        "params": {"status": "string", "date": "date", "service_type": "string"},
        "response": {"orders": "array", "total": "number"}
    },
    {
        "method": "GET",
        "endpoint": "/api/vendor/dashboard",
        "description": "Vendor dashboard analytics",
        "response": {"today_orders": "number", "pending_pickups": "number", "earnings": "object", "rating": "number"}
    },
    
    # Admin APIs
    {
        "method": "GET",
        "endpoint": "/api/admin/analytics",
        "description": "Platform analytics and metrics",
        "response": {"revenue": "object", "orders": "object", "vendors": "object", "customers": "object"}
    },
    {
        "method": "POST",
        "endpoint": "/api/admin/vendors",
        "description": "Add new vendor to platform",
        "body": {"user_id": "uuid", "business_name": "string", "service_areas": "array", "commission_rate": "number"},
        "response": {"vendor": "object", "message": "string"}
    }
]

# Convert to DataFrames for CSV export
schema_df = []
for table_name, table_info in database_schema.items():
    for column in table_info["columns"]:
        schema_df.append({
            "table": table_name,
            "table_description": table_info["description"],
            "column": column["name"],
            "data_type": column["type"],
            "constraints": column["constraints"],
            "description": column["description"]
        })

schema_df = pd.DataFrame(schema_df)
api_df = pd.DataFrame(api_endpoints)

# Save to CSV files
schema_df.to_csv('mypresswala_database_schema.csv', index=False)
api_df.to_csv('mypresswala_api_endpoints.csv', index=False)

print("Database Schema Summary:")
print("="*50)
print(f"Total Tables: {len(database_schema)}")
for table, info in database_schema.items():
    print(f"- {table}: {len(info['columns'])} columns - {info['description']}")

print(f"\nAPI Endpoints Summary:")
print("="*50)
print(f"Total Endpoints: {len(api_endpoints)}")
method_counts = {}
for endpoint in api_endpoints:
    method = endpoint['method']
    method_counts[method] = method_counts.get(method, 0) + 1
    
for method, count in method_counts.items():
    print(f"- {method}: {count} endpoints")

print(f"\nFiles created:")
print("- mypresswala_database_schema.csv")
print("- mypresswala_api_endpoints.csv")