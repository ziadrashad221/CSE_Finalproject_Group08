<?php

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $name  = $_POST["name"]  ?? "";
    $email = $_POST["email"] ?? "";
    $event = $_POST["event"] ?? "";

    $url = "https://formspree.io/f/xgovokkw";

    $data = [
        "name"  => $name,
        "email" => $email,
        "event" => $event
    ];

    $ch = curl_init($url);

    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($data));
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        "Accept: application/json"
    ]);

    curl_exec($ch);
    curl_close($ch);

    header("Location:../pages/thank-you.html");
    exit;
}
