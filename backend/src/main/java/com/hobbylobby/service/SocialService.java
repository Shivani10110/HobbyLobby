package com.hobbylobby.service;

import com.hobbylobby.model.*;
import com.hobbylobby.repository.*;
import javax.crypto.Cipher;
import javax.crypto.spec.SecretKeySpec;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Base64;
import java.util.List;

@Service
public class SocialService {
    @Autowired private UserRepository userRepository;
    @Autowired private FriendRequestRepository friendRequestRepository;
    @Autowired private NotificationRepository notificationRepository;
    @Autowired private MessageRepository messageRepository;

    private final byte[] secretKeyBytes = "1234567890123456".getBytes();

    public String sendFriendRequest(Long senderId, Long receiverId){
        User sender = userRepository.findById(senderId).get();
        User receiver = userRepository.findById(receiverId).get();
        FriendRequest fr = new FriendRequest();
        fr.setSender(sender); fr.setReceiver(receiver); fr.setStatus("PENDING");
        friendRequestRepository.save(fr);

        Notification n = new Notification();
        n.setUser(receiver); n.setMessage(sender.getEmail()+" sent a request");
        notificationRepository.save(n);

        return "Request sent";
    }

    public String respondRequest(Long requestId, String action){
        FriendRequest fr = friendRequestRepository.findById(requestId).get();
        fr.setStatus(action.toUpperCase());
        friendRequestRepository.save(fr);

        Notification n = new Notification();
        n.setUser(fr.getSender());
        n.setMessage("Your request was "+action.toLowerCase());
        notificationRepository.save(n);

        return "Request "+action;
    }

    public List<Notification> getNotifications(Long userId){
        User user = userRepository.findById(userId).get();
        return notificationRepository.findByUser(user);
    }

    public String sendMessage(Long senderId, Long receiverId, String message){
        User sender = userRepository.findById(senderId).get();
        User receiver = userRepository.findById(receiverId).get();
        try {
            Cipher cipher = Cipher.getInstance("AES");
            SecretKeySpec key = new SecretKeySpec(secretKeyBytes,"AES");
            cipher.init(Cipher.ENCRYPT_MODE,key);
            String encrypted = Base64.getEncoder().encodeToString(cipher.doFinal(message.getBytes()));

            Message m = new Message();
            m.setSender(sender); m.setReceiver(receiver); m.setContent(encrypted);
            messageRepository.save(m);
            return "Message sent";
        } catch(Exception e){ return e.getMessage(); }
    }

    public List<Message> getChat(Long userId1, Long userId2){
        User u1 = userRepository.findById(userId1).get();
        User u2 = userRepository.findById(userId2).get();
        List<Message> chat = messageRepository.findBySenderAndReceiverOrReceiverAndSender(u1,u2,u1,u2);
        chat.forEach(m->{
            try{
                Cipher cipher = Cipher.getInstance("AES");
                SecretKeySpec key = new SecretKeySpec(secretKeyBytes,"AES");
                cipher.init(Cipher.DECRYPT_MODE,key);
                byte[] decoded = Base64.getDecoder().decode(m.getContent());
                m.setContent(new String(cipher.doFinal(decoded)));
            } catch(Exception e){ m.setContent("ERROR"); }
        });
        return chat;
    }
}
