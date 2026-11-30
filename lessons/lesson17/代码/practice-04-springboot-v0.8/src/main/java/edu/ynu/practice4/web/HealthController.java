package edu.ynu.practice4.web;
import java.util.Map; import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api") public class HealthController { @GetMapping("/health") public Map<String,String> health(){return Map.of("status","UP","system","course-selection");} }
