# AUST CDC Admin Panel

## Accessing the Admin Panel

To access the admin panel, visit: `/admin/login`

Simply click the "Enter Admin Panel" button - no email or password required.

## Admin Features

### 1. Events Management (`/admin/events`)

#### Upcoming Events
- **Add Upcoming Event**: Create new events with the following details:
  - Event Title
  - Date and Time
  - Location
  - Description
  - Category (Workshop, Career Fair, etc.)
  - Fee (Free or amount)
  - Total Spots and Registered count
  - **Google Form Registration Link**: This will be connected to the "Register Now" button on the public events page
  - Event Image URL

- **Edit/Delete**: Modify or remove existing upcoming events

#### Past Events
- **Add Past Event**: Document completed events with:
  - Event Title
  - Date and Time
  - Description
  - Event Summary/Highlights
  - Total Attendees
  - **Event Photos**: Add multiple photo URLs (comma-separated) for event galleries/vlogs

- **Edit/Delete**: Modify or remove past event records

### 2. Team Management (`/admin/team`)

- **Add Team Member**: Create new team member profiles with:
  - Full Name
  - Position (Executive Board, Director, or Member)
  - Role/Title
  - Department (CSE, EEE, etc.)
  - Profile Photo URL
  - **Description**: For executive positions only - add a detailed bio or description
  - Contact Information:
    - Email
    - LinkedIn URL
    - Facebook URL
    - Instagram URL

- **Filter by Position**: View team members by:
  - All Members
  - Executive Board
  - Directors  
  - General Members

- **Edit/Delete**: Modify or remove team member profiles

## Data Storage

Currently, all data is stored in local state (in-memory). Data will be lost on page refresh. For permanent storage, you would need to:
1. Connect to Supabase (backend database)
2. Or export/import data using JSON files
3. Or implement localStorage persistence

## Navigation

The admin panel includes:
- **Dashboard**: Overview with quick stats and recent activity
- **Events**: Manage both upcoming and past events
- **Team**: Manage team member profiles
- **Exit Admin**: Returns to the public website
- **Logout**: Returns to login page

## Notes

- Forms appear as modal overlays when adding or editing items
- All forms include validation for required fields
- Executive board members can have descriptions, other positions cannot
- Multiple photos can be added to past events using comma-separated URLs
