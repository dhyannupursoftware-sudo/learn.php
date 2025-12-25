<?php

$age= array(
 "A"=>'Dhyan',
"B"=>'krushna',
"C"=>'prashuk'); 


array_walk ($age,"myfun");

function myfun($key,$value){
    echo "$key : $value<br>" ;
}




?>