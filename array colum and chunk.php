<?php
  
$emp=[
array("id"=>1,"first_name"=>"dhyan","last_name"=>"patel"),
array("id"=>2,"first_name"=>"mayank","last_name"=>"vasava"),
array("id"=>3,"first_name"=>"rahul","last_name"=>"parmar"),
array("id"=>41,"first_name"=>"krushna","last_name"=>"singh"),
];
 
$a= array_column($emp,"id");

echo "<pre>";
print_r($a);
echo"</pre>";

?>