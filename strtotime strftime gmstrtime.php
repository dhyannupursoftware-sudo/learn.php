<?php

date_default_timezone_set("Asia/Kolkata");


echo date("d/m/Y",strtotime("13 march 2026"))."<br>";
echo date("d/m/Y  h:m:s",strtotime("+5 hours")). "<br>";
echo date("d/m/Y  h:m:s",strtotime("+1week"))."<br>";




?>