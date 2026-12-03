# PRD — Task Manager MVP

## 1. Product Overview

**Product name:** Task Manager

**Product type:** Web application

**Purpose:** Task Manager is a simple web application that helps users organize and manage their daily tasks.

The goal of the MVP is to provide the essential functionality needed to create, view, complete, and delete tasks.

## 2. Target Users

The application is designed for people who want a simple way to organize personal tasks and keep track of their daily activities.

## 3. MVP Scope

The first version of the application will include the following features:

### 3.1 Add Tasks
Users can enter a task name and add a new task to the task list.

### 3.2 View Tasks
Users can see all tasks displayed in an organized list.

### 3.3 Complete Tasks
Users can mark tasks as completed or change them back to active.

### 3.4 Delete Tasks
Users can remove tasks from the list when they are no longer needed.

### 3.5 Save Tasks
Tasks will be stored in the browser using localStorage so that they remain available after refreshing the page.

## 4. Functional Requirements

- The application must allow users to add tasks.
- Empty task names must not be accepted.
- The application must display the current task list.
- Users must be able to mark tasks as completed.
- Users must be able to delete tasks.
- Task data must be saved in localStorage.
- The task list must be restored when the application is reopened or refreshed.

## 5. Non-Functional Requirements

- The interface should be simple and easy to use.
- The application should work in a modern web browser.
- The layout should be responsive.
- The code should follow the project's ESLint and Stylelint rules.
- The application should be built using React and Vite.

## 6. Technology Stack

- React
- Vite
- JavaScript
- CSS Modules
- ESLint
- Stylelint
- Git
- GitHub

## 7. Tasks Outside the MVP Scope

The following features are not included in the first version:

- User registration and authentication.
- Cloud synchronization.
- Sharing tasks with other users.
- Task deadlines and notifications.
- Categories and priorities.

These features may be considered for future development.

## 8. Testing and Acceptance Criteria

The MVP will be considered successful when:

1. A user can add a new task.
2. A user can see the added task in the list.
3. A user can mark a task as completed.
4. A user can change a completed task back to active.
5. A user can delete a task.
6. Tasks remain saved after refreshing the browser.
7. The application builds successfully without errors.

## 9. Development Plan

The project will be developed in the following stages:

1. Prepare the PRD and define the MVP scope.
2. Create development tasks in GitHub Issues.
3. Implement the application interface.
4. Implement task management functionality.
5. Add localStorage support.
6. Test the main application features.
7. Prepare the MVP presentation.

## 10. Project Organization

The project is being developed individually.

The developer is responsible for planning, documentation, implementation, testing, version control, and presentation.

**GitHub repository:**
https://github.com/anastasiiakulpynova-netizen/task-manager-lab4