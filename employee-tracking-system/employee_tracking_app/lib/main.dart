import 'package:flutter/material.dart';

// Entry point for the Flutter application.
void main() {
  runApp(const EmployeeTrackingApp());
}

/// A minimal Flutter application that sets up the basic theme and
/// home page. During later development this will be expanded to
/// include authentication, localization, state management and
/// geofencing services.
class EmployeeTrackingApp extends StatelessWidget {
  const EmployeeTrackingApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Employee Tracking App',
      theme: ThemeData(
        primarySwatch: Colors.blue,
      ),
      home: const PlaceholderHomePage(),
    );
  }
}

/// A placeholder home page. This simple screen demonstrates the
/// structure of the app and will be replaced with actual login
/// and clock‑in/out screens as development progresses.
class PlaceholderHomePage extends StatelessWidget {
  const PlaceholderHomePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Employee Tracking'),
      ),
      body: const Center(
        child: Text(
          'Welcome to the Employee Tracking App',
          textAlign: TextAlign.center,
        ),
      ),
    );
  }
}