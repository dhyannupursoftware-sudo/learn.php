<?php
date_default_timezone_set("Asia/Kolkata");

echo "<pre>";
print_r(date_parse("2024/03/12  12:45:37"));
echo "</pre>";
  

$tr = date_parse("2024/03/12  12:45:37");
echo $tr['minute'];

?>