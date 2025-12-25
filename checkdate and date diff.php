<?php

$day1 = date_create("2025/01/13");
$day2 = date_create("2025/11/23");

$diff = date_diff($day1,$day2);

echo $diff -> days . "days";
echo "<pre>";
print_r($diff);
echo "</pre>";


?>