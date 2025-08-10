import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Send, Phone, Video, MoveVertical as MoreVertical, Search, Star, Clock, CircleCheck as CheckCircle, CircleAlert as AlertCircle } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';

const colors = {
  primary: '#ffde59',
  secondary: '#102847',
  white: '#ffffff',
  gray: '#f8f9fa',
  darkGray: '#6c757d',
  success: '#28a745',
  warning: '#ffc107',
  danger: '#dc3545',
  info: '#17a2b8',
};

const getConversationsForUser = (userRole: string, isDriverMode: boolean) => {
  const baseConversations = [
    {
      id: 1,
      name: 'Suporte DRIROAD',
      type: 'Suporte',
      lastMessage: 'Como posso ajudar você hoje?',
      time: '09:00',
      unread: 0,
      avatar: 'SD',
      online: true,
      priority: 'normal',
    }
  ];

  if (userRole === 'student') {
    return [
      {
        id: 2,
        name: 'Carlos Silva',
        type: 'Instrutor',
        lastMessage: 'Pronto para a aula de amanhã?',
        time: '14:30',
        unread: 2,
        avatar: 'CS',
        online: true,
        priority: 'normal',
      },
      {
        id: 3,
        name: 'João Pereira',
        type: 'Motorista',
        lastMessage: 'Obrigado pela corrida!',
        time: '12:15',
        unread: 0,
        avatar: 'JP',
        online: false,
        priority: 'normal',
      },
      ...baseConversations,
    ];
  }

  if (userRole === 'instructor') {
    if (isDriverMode) {
      return [
        {
          id: 4,
          name: 'Ana Costa',
          type: 'Passageira',
          lastMessage: 'Chegando em 2 minutos',
          time: '15:45',
          unread: 1,
          avatar: 'AC',
          online: true,
          priority: 'high',
        },
        {
          id: 5,
          name: 'Pedro Santos',
          type: 'Passageiro',
          lastMessage: 'Corrida foi excelente!',
          time: '11:20',
          unread: 0,
          avatar: 'PS',
          online: false,
          priority: 'normal',
        },
        ...baseConversations,
      ];
    } else {
      return [
        {
          id: 6,
          name: 'Maria Santos',
          type: 'Aluna',
          lastMessage: 'Posso remarcar a aula?',
          time: '16:20',
          unread: 3,
          avatar: 'MS',
          online: true,
          priority: 'high',
        },
        {
          id: 7,
          name: 'Roberto Lima',
          type: 'Aluno',
          lastMessage: 'Obrigado pela aula!',
          time: '10:30',
          unread: 0,
          avatar: 'RL',
          online: false,
          priority: 'normal',
        },
        {
          id: 8,
          name: 'Julia Mendes',
          type: 'Aluna',
          lastMessage: 'Quando é o próximo simulado?',
          time: 'Ontem',
          unread: 1,
          avatar: 'JM',
          online: true,
          priority: 'normal',
        },
        ...baseConversations,
      ];
    }
  }

  if (userRole === 'driver') {
    return [
      {
        id: 9,
        name: 'Fernanda Silva',
        type: 'Passageira',
        lastMessage: 'Estou no local combinado',
        time: '14:50',
        unread: 2,
        avatar: 'FS',
        online: true,
        priority: 'high',
      },
      {
        id: 10,
        name: 'Carlos Oliveira',
        type: 'Passageiro',
        lastMessage: 'Viagem tranquila, obrigado!',
        time: '13:15',
        unread: 0,
        avatar: 'CO',
        online: false,
        priority: 'normal',
      },
      ...baseConversations,
    ];
  }

  return baseConversations;
};

const getMessagesForConversation = (conversationId: number) => {
  const messageTemplates = {
    1: [ // Suporte
      {
        id: 1,
        text: 'Olá! Como posso ajudar você hoje?',
        sender: 'other',
        time: '09:00',
      },
    ],
    2: [ // Instrutor Carlos
      {
        id: 1,
        text: 'Oi! Tudo bem para a aula de amanhã às 15h?',
        sender: 'other',
        time: '14:25',
      },
      {
        id: 2,
        text: 'Sim! Estou ansioso para praticar baliza',
        sender: 'me',
        time: '14:27',
      },
      {
        id: 3,
        text: 'Perfeito! Vamos focar nisso. Lembre de trazer a documentação',
        sender: 'other',
        time: '14:30',
      },
    ],
    6: [ // Aluna Maria
      {
        id: 1,
        text: 'Professor, preciso remarcar nossa aula de quinta',
        sender: 'other',
        time: '16:15',
      },
      {
        id: 2,
        text: 'Surgiu um compromisso no trabalho',
        sender: 'other',
        time: '16:16',
      },
      {
        id: 3,
        text: 'Sem problemas! Que dia seria melhor para você?',
        sender: 'me',
        time: '16:18',
      },
      {
        id: 4,
        text: 'Sexta de manhã você tem horário?',
        sender: 'other',
        time: '16:20',
      },
    ],
  };

  return messageTemplates[conversationId as keyof typeof messageTemplates] || [];
};

export default function ChatScreen() {
  const [selectedConversation, setSelectedConversation] = useState<number | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchText, setSearchText] = useState('');
  const [showContactModal, setShowContactModal] = useState(false);
  
  const { user, isDriverMode } = useAuth();
  
  const conversations = getConversationsForUser(user?.role || 'student', isDriverMode);
  const filteredConversations = conversations.filter(conv => 
    conv.name.toLowerCase().includes(searchText.toLowerCase()) ||
    conv.type.toLowerCase().includes(searchText.toLowerCase())
  );

  const Logo = () => (
    <View style={styles.logoContainer}>
      <Text style={styles.logoText}>
        <Text style={styles.logoDri}>DRI</Text>
        <Text style={styles.logoRoad}>ROAD</Text>
      </Text>
      <Text style={styles.logoSubtitle}>
        Chat {user?.role === 'instructor' && isDriverMode ? '• Modo Motorista' : ''}
      </Text>
    </View>
  );

  const ConversationItem = ({ conversation }: { conversation: any }) => (
    <TouchableOpacity
      style={[
        styles.conversationItem,
        conversation.priority === 'high' && styles.conversationItemPriority
      ]}
      onPress={() => setSelectedConversation(conversation.id)}>
      <View style={styles.conversationAvatar}>
        <Text style={styles.avatarText}>{conversation.avatar}</Text>
        {conversation.online && <View style={styles.onlineIndicator} />}
      </View>
      
      <View style={styles.conversationContent}>
        <View style={styles.conversationHeader}>
          <Text style={styles.conversationName}>{conversation.name}</Text>
          <View style={styles.conversationTimeContainer}>
            <Text style={styles.conversationTime}>{conversation.time}</Text>
            {conversation.priority === 'high' && (
              <View style={styles.priorityIndicator}>
                <AlertCircle size={12} color={colors.danger} />
              </View>
            )}
          </View>
        </View>
        <View style={styles.conversationFooter}>
          <View style={styles.conversationTypeContainer}>
            <Text style={styles.conversationType}>{conversation.type}</Text>
            {conversation.type === 'Suporte' && (
              <CheckCircle size={12} color={colors.success} />
            )}
          </View>
          <Text style={styles.lastMessage} numberOfLines={1}>
            {conversation.lastMessage}
          </Text>
          {conversation.unread > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadText}>{conversation.unread}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  const MessageBubble = ({ message }: { message: any }) => (
    <View style={[
      styles.messageBubble,
      message.sender === 'me' ? styles.myMessage : styles.otherMessage
    ]}>
      <Text style={[
        styles.messageText,
        message.sender === 'me' ? styles.myMessageText : styles.otherMessageText
      ]}>
        {message.text}
      </Text>
      <Text style={[
        styles.messageTime,
        message.sender === 'me' ? styles.myMessageTime : styles.otherMessageTime
      ]}>
        {message.time}
      </Text>
    </View>
  );

  const ChatHeader = () => {
    const conversation = conversations.find(c => c.id === selectedConversation);
    if (!conversation) return null;

    return (
      <View style={styles.chatHeader}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setSelectedConversation(null)}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <View style={styles.chatHeaderInfo}>
          <Text style={styles.chatHeaderName}>{conversation.name}</Text>
          <Text style={styles.chatHeaderStatus}>
            {conversation.online ? 'Online' : 'Offline'} • {conversation.type}
          </Text>
        </View>
        <View style={styles.chatHeaderActions}>
          <TouchableOpacity 
            style={styles.headerActionButton}
            onPress={() => setShowContactModal(true)}>
            <Phone size={20} color={colors.white} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerActionButton}>
            <Video size={20} color={colors.white} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerActionButton}>
            <MoreVertical size={20} color={colors.white} />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const QuickReplies = () => {
    const getRepliesForRole = () => {
      if (user?.role === 'instructor' && !isDriverMode) {
        return [
          'Confirmo a aula',
          'Vamos remarcar',
          'Traga a documentação',
          'Foque na prática'
        ];
      }
      if (user?.role === 'driver' || isDriverMode) {
        return [
          'Estou chegando',
          'Já estou aqui',
          'Obrigado!',
          'Boa viagem!'
        ];
      }
      return [
        'Obrigado!',
        'Confirmo',
        'Entendi',
        'Até logo'
      ];
    };

    return (
      <View style={styles.quickRepliesContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {getRepliesForRole().map((reply, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.quickReplyButton}
              onPress={() => setNewMessage(reply)}>
              <Text style={styles.quickReplyText}>{reply}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );
  };

  if (selectedConversation) {
    const messages = getMessagesForConversation(selectedConversation);
    
    return (
      <SafeAreaView style={styles.container}>
        <ChatHeader />
        
        <ScrollView style={styles.messagesContainer}>
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
        </ScrollView>
        
        <QuickReplies />
        
        <View style={styles.messageInputContainer}>
          <TextInput
            style={styles.messageInput}
            placeholder="Digite sua mensagem..."
            value={newMessage}
            onChangeText={setNewMessage}
            placeholderTextColor={colors.darkGray}
            multiline
          />
          <TouchableOpacity 
            style={styles.sendButton}
            onPress={() => setNewMessage('')}>
            <Send size={20} color={colors.secondary} />
          </TouchableOpacity>
        </View>

        {/* Contact Modal */}
        <Modal
          visible={showContactModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowContactModal(false)}>
          <View style={styles.contactModalOverlay}>
            <View style={styles.contactModalContent}>
              <Text style={styles.contactModalTitle}>Opções de Contato</Text>
              <TouchableOpacity style={styles.contactOption}>
                <Phone size={20} color={colors.secondary} />
                <Text style={styles.contactOptionText}>Ligar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.contactOption}>
                <Video size={20} color={colors.secondary} />
                <Text style={styles.contactOptionText}>Videochamada</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.contactCancelButton}
                onPress={() => setShowContactModal(false)}>
                <Text style={styles.contactCancelText}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Logo />
      
      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <Search size={20} color={colors.darkGray} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar conversas..."
            value={searchText}
            onChangeText={setSearchText}
            placeholderTextColor={colors.darkGray}
          />
        </View>
      </View>
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.conversationsHeader}>
          <Text style={styles.sectionTitle}>Conversas</Text>
          <View style={styles.unreadCounter}>
            <Text style={styles.unreadCounterText}>
              {filteredConversations.reduce((sum, conv) => sum + conv.unread, 0)} não lidas
            </Text>
          </View>
        </View>
        
        {filteredConversations.map((conversation) => (
          <ConversationItem key={conversation.id} conversation={conversation} />
        ))}
        
        <View style={styles.chatTips}>
          <Text style={styles.chatTipsTitle}>💬 Dicas de Comunicação</Text>
          <Text style={styles.chatTipsText}>
            {user?.role === 'instructor' 
              ? '• Seja claro sobre horários e locais de aula\n• Dê feedback construtivo aos alunos\n• Mantenha comunicação profissional'
              : user?.role === 'driver' || isDriverMode
              ? '• Confirme sua localização\n• Seja educado e pontual\n• Informe sobre atrasos'
              : '• Seja pontual para aulas e corridas\n• Confirme agendamentos\n• Tire dúvidas quando necessário'
            }
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  logoContainer: {
    alignItems: 'center',
    paddingVertical: 16,
    backgroundColor: colors.secondary,
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  logoDri: {
    color: colors.white,
  },
  logoRoad: {
    color: colors.primary,
  },
  logoSubtitle: {
    color: colors.white,
    fontSize: 14,
    marginTop: 4,
    opacity: 0.8,
  },
  searchContainer: {
    padding: 16,
    backgroundColor: colors.gray,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: colors.secondary,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  conversationsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  unreadCounter: {
    backgroundColor: colors.gray,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  unreadCounterText: {
    fontSize: 12,
    color: colors.darkGray,
    fontWeight: '600',
  },
  conversationItem: {
    flexDirection: 'row',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray,
  },
  conversationItemPriority: {
    backgroundColor: '#fff8f0',
    marginHorizontal: -16,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  conversationAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    position: 'relative',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.success,
    borderWidth: 2,
    borderColor: colors.white,
  },
  conversationContent: {
    flex: 1,
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  conversationName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  conversationTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  conversationTime: {
    fontSize: 12,
    color: colors.darkGray,
  },
  priorityIndicator: {
    marginLeft: 4,
  },
  conversationFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  conversationTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  conversationType: {
    fontSize: 12,
    color: colors.primary,
    backgroundColor: colors.secondary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    marginRight: 4,
    fontWeight: '600',
  },
  lastMessage: {
    flex: 1,
    fontSize: 14,
    color: colors.darkGray,
  },
  unreadBadge: {
    backgroundColor: colors.danger,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  unreadText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.white,
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.secondary,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray,
  },
  backButton: {
    marginRight: 16,
  },
  backButtonText: {
    fontSize: 24,
    color: colors.white,
    fontWeight: 'bold',
  },
  chatHeaderInfo: {
    flex: 1,
  },
  chatHeaderName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.white,
  },
  chatHeaderStatus: {
    fontSize: 14,
    color: colors.primary,
  },
  chatHeaderActions: {
    flexDirection: 'row',
  },
  headerActionButton: {
    marginLeft: 16,
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  messageBubble: {
    maxWidth: '80%',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    marginBottom: 12,
  },
  myMessage: {
    alignSelf: 'flex-end',
    backgroundColor: colors.primary,
  },
  otherMessage: {
    alignSelf: 'flex-start',
    backgroundColor: colors.gray,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 20,
  },
  myMessageText: {
    color: colors.secondary,
  },
  otherMessageText: {
    color: colors.secondary,
  },
  messageTime: {
    fontSize: 12,
    marginTop: 4,
  },
  myMessageTime: {
    color: colors.secondary,
    opacity: 0.7,
  },
  otherMessageTime: {
    color: colors.darkGray,
  },
  quickRepliesContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: colors.gray,
  },
  quickReplyButton: {
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  quickReplyText: {
    fontSize: 14,
    color: colors.secondary,
    fontWeight: '600',
  },
  messageInputContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.gray,
    alignItems: 'flex-end',
  },
  messageInput: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginRight: 12,
    maxHeight: 100,
    fontSize: 16,
  },
  sendButton: {
    backgroundColor: colors.primary,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatTips: {
    backgroundColor: '#e8f4fd',
    borderRadius: 12,
    padding: 16,
    marginTop: 24,
    marginBottom: 32,
  },
  chatTipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 8,
  },
  chatTipsText: {
    fontSize: 14,
    color: colors.secondary,
    lineHeight: 20,
  },
  contactModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactModalContent: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 24,
    width: '80%',
    maxWidth: 300,
  },
  contactModalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 20,
    textAlign: 'center',
  },
  contactOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: colors.gray,
    borderRadius: 12,
    marginBottom: 12,
  },
  contactOptionText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.secondary,
    marginLeft: 12,
  },
  contactCancelButton: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  contactCancelText: {
    fontSize: 16,
    color: colors.darkGray,
  },
});