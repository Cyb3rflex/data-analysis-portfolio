import json
import random
from datetime import datetime, timedelta

import utils.transport
import utils.session
def generate_sales_data():
    products = ["Laptop", "Smartphone", "Headphones", "Tablet", "Monitor", "Smartwatch"]
    regions = ["North", "South", "East", "West"]
    categories = ["Electronics", "Personal Tech", "Audio"]
    
    data = []
    start_date = datetime(2023, 1, 1)
    
    for i in range(1000):
        date = start_date + timedelta(days=random.randint(0, 365))
        product = random.choice(products)
        region = random.choice(regions)
        category = random.choice(categories)
        quantity = random.randint(1, 5)
        unit_price = random.randint(100, 1500)
        revenue = quantity * unit_price
        
        data.append({
            "date": date.strftime("%Y-%m-%d"),
            "product": product,
            "category": category,
            "region": region,
            "quantity": quantity,
            "revenue": revenue
        })
    return data

def generate_churn_data():
    contract_types = ["Month-to-month", "One year", "Two year"]
    internet_services = ["DSL", "Fiber optic", "No"]
    
    data = []
    for i in range(500):
        tenure = random.randint(1, 72)
        monthly_charges = random.uniform(20.0, 120.0)
        total_charges = tenure * monthly_charges
        contract = random.choice(contract_types)
        internet = random.choice(internet_services)
        
        # Simple churn logic: manual bias
        churn = "Yes" if (contract == "Month-to-month" and random.random() > 0.4) else "No"
        
        data.append({
            "customerID": f"CUST-{i}",
            "tenure": tenure,
            "contract": contract,
            "internet_service": internet,
            "monthly_charges": float(f"{monthly_charges:.2f}"),
            "total_charges": float(f"{total_charges:.2f}"),
            "churn": churn
        })
    return data

def generate_traffic_data():
    sources = ["Organic Search", "Social Media", "Referral", "Direct"]
    devices = ["Desktop", "Mobile", "Tablet"]
    
    data = []
    for i in range(12):
        month = (datetime(2023, 1, 1) + timedelta(days=31*i)).strftime("%b")
        for source in sources:
            visitors = random.randint(1000, 5000)
            conversion_rate = random.uniform(0.01, 0.05)
            bounce_rate = random.uniform(0.3, 0.6)
            
            data.append({
                "month": month,
                "source": source,
                "visitors": visitors,
                "conversions": int(visitors * conversion_rate),
                "bounce_rate": float(f"{bounce_rate:.2f}")
            })
    return data

if __name__ == "__main__":
    datasets = {
        "sales_data": generate_sales_data(),
        "churn_data": generate_churn_data(),
        "traffic_data": generate_traffic_data()
    }
    
    with open("processed_data.json", "w") as f:
        json.dump(datasets, f, indent=4)
    print("Data generated successfully in processed_data.json")
