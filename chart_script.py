import plotly.graph_objects as go
import plotly.io as pio
import numpy as np

# Define positions for a cleaner layout (x, y coordinates)
positions = {
    # User types - positioned at corners/edges
    "Customer": (0, 8),
    "Super Admin": (0, 0),
    "Vendor": (8, 4),
    "Delivery": (0, 4),
    
    # Main order flow - horizontal progression
    "Order Placed": (2, 8),
    "Pickup Sched": (3, 8),
    "Items Picked": (4, 8),
    "At Vendor": (6, 6),
    "Ironing Proc": (7, 6),
    "Quality Check": (8, 6),
    "Out for Del": (6, 2),
    "Delivered": (4, 2),
    "Payment Done": (2, 2),
    
    # Decision points
    "Delivery Type": (3, 6),
    "Standard 48h": (2, 6),
    "Express 24h": (4, 6),
    
    # Commission
    "12% Standard": (1, 4),
    "24% Express": (5, 4),
    "Track System": (1, 1)
}

# Define colors for different user types
user_colors = {
    "Customer": "#2E8B57",      # Sea green
    "Super Admin": "#DB4545",    # Bright red  
    "Vendor": "#1FB8CD",         # Strong cyan
    "Delivery": "#5D878F"        # Cyan
}

# Process colors
process_color = "#D2BA4C"  # Moderate yellow
decision_color = "#B4413C"  # Moderate red

# Create node colors based on type
node_colors = []
node_labels = []
x_pos = []
y_pos = []

for label, (x, y) in positions.items():
    node_labels.append(label)
    x_pos.append(x)
    y_pos.append(y)
    
    if label in user_colors:
        node_colors.append(user_colors[label])
    elif "Type" in label or "%" in label:
        node_colors.append(decision_color)
    else:
        node_colors.append(process_color)

# Define connections for flow arrows
connections = [
    ("Customer", "Order Placed"),
    ("Order Placed", "Pickup Sched"),
    ("Pickup Sched", "Delivery Type"),
    ("Delivery Type", "Standard 48h"),
    ("Delivery Type", "Express 24h"),
    ("Standard 48h", "Items Picked"),
    ("Express 24h", "Items Picked"),
    ("Items Picked", "At Vendor"),
    ("At Vendor", "Ironing Proc"),
    ("Ironing Proc", "Quality Check"),
    ("Quality Check", "Out for Del"),
    ("Out for Del", "Delivered"),
    ("Delivered", "Payment Done"),
    ("Standard 48h", "12% Standard"),
    ("Express 24h", "24% Express"),
    ("Super Admin", "Track System"),
    ("Track System", "Payment Done"),
    ("Delivery", "Items Picked"),
    ("Delivery", "Out for Del"),
    ("Vendor", "At Vendor"),
    ("Vendor", "Ironing Proc"),
    ("Vendor", "Quality Check")
]

fig = go.Figure()

# Add connections as lines
for start, end in connections:
    start_pos = positions[start]
    end_pos = positions[end]
    
    fig.add_trace(go.Scatter(
        x=[start_pos[0], end_pos[0]],
        y=[start_pos[1], end_pos[1]],
        mode='lines',
        line=dict(color='rgba(128,128,128,0.5)', width=2),
        showlegend=False,
        hoverinfo='skip'
    ))

# Add nodes as scatter points
fig.add_trace(go.Scatter(
    x=x_pos,
    y=y_pos,
    mode='markers+text',
    marker=dict(
        size=25,
        color=node_colors,
        line=dict(width=2, color='white')
    ),
    text=node_labels,
    textposition="middle center",
    textfont=dict(size=10, color='white'),
    showlegend=False,
    hovertemplate='%{text}<extra></extra>'
))

# Add legend manually for user types
legend_y = 9
for role, color in user_colors.items():
    fig.add_trace(go.Scatter(
        x=[9], y=[legend_y],
        mode='markers',
        marker=dict(size=15, color=color),
        name=role,
        showlegend=True
    ))
    legend_y -= 0.5

fig.update_layout(
    title="MyPressWala Service Flow",
    xaxis=dict(
        showgrid=False,
        zeroline=False,
        showticklabels=False,
        range=[-0.5, 10]
    ),
    yaxis=dict(
        showgrid=False,
        zeroline=False,
        showticklabels=False,
        range=[-0.5, 9.5]
    ),
    plot_bgcolor='white',
    legend=dict(
        orientation='v',
        yanchor='top',
        y=1,
        xanchor='left',
        x=1.02,
        title="User Roles"
    )
)

fig.update_traces(cliponaxis=False)

# Save the chart
fig.write_image("mypresswala_flowchart.png")