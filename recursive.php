<?php
 function display ($number){
    if ($number <= 12){
        echo "$number <br>";
        display ($number + 1);
    }
 }
 display(1);
 ?>




