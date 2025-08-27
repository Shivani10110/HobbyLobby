package com.hobbylobby.controller;

import com.hobbylobby.model.*;
import com.hobbylobby.repository.*;
import com.hobbylobby.service.SocialService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/social")
public class SocialController {
    @Autowired private SocialService socialService;

    @PostMapping("/friend-request")
    public String sendRequest(@RequestParam Long senderId, @RequestParam Long receiverId){
        return socialService.sendFriendRequest(senderId, receiverId);
    }

    @PostMapping("/friend-request/respond")
    public String respondRequest(@RequestParam Long requestId, @RequestParam String action){
        return socialService.respondRequest(requestId, action);
    }

    @GetMapping("/notifications/{userId}")
    public List<Notification> getNotifications(@PathVariable Long userId){
        return socialService.getNotifications(userId);
    }

    @PostMapping("/chat/send")
    public String sendMessage(@RequestParam Long senderId,@RequestParam Long receiverId,@RequestParam String message){
        return socialService.sendMessage(senderId,receiverId,message);
    }

    @GetMapping("/chat/{userId1}/{userId2}")
    public List<Message> getChat(@PathVariable Long userId1,@PathVariable Long userId2){
        return socialService.getChat(userId1,userId2);
    }
}
