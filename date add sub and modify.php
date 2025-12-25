<?php

$day1 = date_create("2025/01/13");
//date_add($day1,date_interval_create_from_date_string("30 days"));
date_modify($day1,"-30 days");

echo date_format($day1,"d/m/Y");
?>