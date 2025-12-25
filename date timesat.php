<?php

$date = date_create("2022/06/13");

 date_time_set($date,14,12);

 echo date_format($date,"d/m/Y  h:i:s");


?>