<?php
date_default_timezone_set("Asia/Kolkata");

$olddate = mktime(0,0,0,12,12,2024);

$date = getdate($olddate);
echo $date["month"]. "-" .$date[ "year"] . "-" . $date["mday"];


echo "<pre>";
print_r(getdate());
echo "</pre>";


?>