<?php

$dhyan = 100;


var_dump( filter_var($dhyan, FILTER_VALIDATE_INT));
$options = array("options" => array("min_range" => 30,
                "max_range" => 50));

if(filter_var($dhyan,FILTER_VALIDATE_INT,$options)){
      echo "<br>$dhyan is integer";
}else{
       echo "<br>$dhyan is not integer";
}


?>