<?php
/**
 * ====================================================
 * File: events-display.php
      * Project: EventPlanner Website
 * Author: Ziad Rashad Saeed | ID: 222100664
 * Description: PHP processor to retrieve and display tabular information
 *              of one table from a back-end database.
 *              This is a bonus feature that demonstrates database connectivity.
 * ====================================================
 */

// Database configuration
// Note: Update these credentials with your actual database connection details
$host = "localhost";
$username = "root";
$password = "";
$database = "eventplanner_db";

// Create database connection
// Using mysqli for database connectivity
$conn = new mysqli($host, $username, $password, $database);

// Check connection
// If connection fails, display error message
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// SQL query to retrieve events from database table
// Selecting all columns from events table
$sql = "SELECT event_name, event_date, event_location, event_cost FROM events ORDER BY event_date ASC";

// Execute query and store result
$result = $conn->query($sql);

// Check if query was successful and returned rows
if ($result && $result->num_rows > 0) {
    
    // Start HTML table output
    echo "<table>\n";
    echo "    <caption>Events from Database</caption>\n";
    echo "    <thead>\n";
    echo "        <tr>\n";
    echo "            <th>Event Name</th>\n";
    echo "            <th>Date</th>\n";
    echo "            <th>Location</th>\n";
    echo "            <th>Cost</th>\n";
    echo "        </tr>\n";
    echo "    </thead>\n";
    echo "    <tbody>\n";
    
    // Loop through each row in the result set
    // Fetch associative array for each row
    while($row = $result->fetch_assoc()) {
        echo "        <tr>\n";
        echo "            <td>" . htmlspecialchars($row["event_name"]) . "</td>\n";
        echo "            <td>" . htmlspecialchars($row["event_date"]) . "</td>\n";
        echo "            <td>" . htmlspecialchars($row["event_location"]) . "</td>\n";
        echo "            <td>" . htmlspecialchars($row["event_cost"]) . "</td>\n";
        echo "        </tr>\n";
    }
    
    // Close table body and table tags
    echo "    </tbody>\n";
    echo "</table>\n";
    
} else {
    // Display message if no results found
    echo "<p>No events found in the database.</p>\n";
}

// Close database connection
$conn->close();
?>
